import pandas as pd
from sklearn.model_selection import train_test_split
from sklearn.preprocessing import StandardScaler
import tensorflow as tf
from tensorflow.keras import Model, regularizers, models, layers
from tensorflow.keras.layers import Dense, Input, Flatten, MultiHeadAttention, LayerNormalization, Reshape, Dropout, Embedding, LSTM, Concatenate, GlobalAveragePooling1D, Layer, Activation
import tensorflow.keras.backend as K
from tensorflow.keras.losses import CategoricalCrossentropy
from tensorflow.keras.optimizers import Adam
from tensorflow.keras.layers import BatchNormalization
from sklearn.metrics import mean_squared_error, r2_score, mean_absolute_error

def r_squared(y_true, y_pred):
    ss_res = K.sum(K.square(y_true - y_pred)) 
    ss_tot = K.sum(K.square(y_true - K.mean(y_true))) 
    return 1 - ss_res / (ss_tot + K.epsilon())


class TransformerBlock(layers.Layer):
    def __init__(self, d_model, num_heads, ff_dim, rate=0.1, **kwargs):
        super(TransformerBlock, self).__init__(**kwargs)
        self.d_model = d_model
        self.num_heads = num_heads
        self.ff_dim = ff_dim
        self.rate = rate

        # Generate a unique identifier for each instance
        uid = str(id(self))

        self.att = layers.MultiHeadAttention(
            num_heads=num_heads, key_dim=d_model, name=f'att_{uid}'
        )
        self.ffn = models.Sequential([
            layers.Dense(ff_dim, activation="relu", name=f'ffn_dense1_{uid}'),
            layers.Dense(d_model, name=f'ffn_dense2_{uid}'),
        ], name=f'ffn_{uid}')
        self.layernorm1 = layers.LayerNormalization(
            epsilon=1e-6, name=f'layernorm1_{uid}'
        )
        self.layernorm2 = layers.LayerNormalization(
            epsilon=1e-6, name=f'layernorm2_{uid}'
        )
        self.dropout1 = layers.Dropout(rate, name=f'dropout1_{uid}')
        self.dropout2 = layers.Dropout(rate, name=f'dropout2_{uid}')

    def call(self, inputs, training=False):
        attn_output = self.att(inputs, inputs)
        attn_output = self.dropout1(attn_output, training=training)
        out1 = self.layernorm1(inputs + attn_output)
        ffn_output = self.ffn(out1)
        ffn_output = self.dropout2(ffn_output, training=training)
        return self.layernorm2(out1 + ffn_output)

    def get_config(self):
        config = super(TransformerBlock, self).get_config()
        config.update({
            'd_model': self.d_model,
            'num_heads': self.num_heads,
            'ff_dim': self.ff_dim,
            'rate': self.rate,
        })
        return config
    
# Build the transformer model
def build_transformer_model(input_dim, out_shape, d_model, num_heads, ff_dim, num_layers):
    inputs = layers.Input(shape=(input_dim,))

    # Project input to a sequence with shape (batch_size, sequence_length, d_model)
    x = layers.Dense(d_model)(inputs)
    x = layers.Reshape((1, d_model))(x)  # Reshape into (batch_size, sequence_length=1, d_model)

    # Add transformer layers
    for _ in range(num_layers):
        x = TransformerBlock(d_model, num_heads, ff_dim)(x)

    # Global average pooling
    x = layers.GlobalAveragePooling1D()(x)
    outputs = layers.Dense(out_shape)(x)

    model = models.Model(inputs=inputs, outputs=outputs)
    return model


def transformer(in_shape, out_shape):
    model = build_transformer_model(input_dim=in_shape, out_shape=out_shape, d_model=256, num_heads=16, ff_dim=256, num_layers=4)
    model.compile(
        optimizer=Adam(learning_rate=1e-5),
        loss='mean_squared_error',
        metrics=['mean_absolute_error', r_squared]
    )
    return model

def linear(in_shape, out_shape):
    input_layer = Input(shape=(in_shape,))
    dim = 256
    x = Dense(8 * dim)(input_layer)  # Reduced units, no regularization
    x = BatchNormalization()(x)
    x = Activation('relu')(x)  # Activation after batch norm
    x = Dropout(0.1)(x)

    x = Dense(4 * dim)(x)  # Reduced units, no regularization
    x = BatchNormalization()(x)
    x = Activation('relu')(x)  # Activation after batch norm
    x = Dropout(0.1)(x)

    x = Dense(2 * dim)(x)  # Reduced units, no regularization
    x = BatchNormalization()(x)
    x = Activation('relu')(x)  # Activation after batch norm
    x = Dropout(0.1)(x)

    x = Dense(dim)(x)  # Reduced units, no regularization
    x = BatchNormalization()(x)
    x = Activation('relu')(x)  # Activation after batch norm
    x = Dropout(0.1)(x)

    output_layer = Dense(out_shape, activation='linear')(x)

    model = Model(inputs=input_layer, outputs=output_layer)
    model.compile(
        optimizer=Adam(learning_rate=1e-5),
        loss='mean_squared_error',
        metrics=['mean_absolute_error', r_squared]
    )

    return model

class LearningRecorder(tf.keras.callbacks.Callback):
    def on_train_begin(self, logs=None):
        self.mae = []
        self.val_mae = []
        self.r_squared = []
        self.val_r_squared = []
    
    def on_epoch_end(self, epoch, logs=None):
        self.mae.append(logs.get('mean_absolute_error'))
        self.val_mae.append(logs.get('val_mean_absolute_error'))
        self.r_squared.append(logs.get('r_squared'))
        self.val_r_squared.append(logs.get('val_r_squared'))
        
