import pandas as pd
from sklearn.model_selection import train_test_split
from sklearn.preprocessing import StandardScaler
import tensorflow as tf
from tensorflow.keras import Model, regularizers, models, layers
from tensorflow.keras.layers import Dense, Input, Flatten, MultiHeadAttention, LayerNormalization, Reshape, Dropout, Embedding, LSTM, Concatenate, GlobalAveragePooling1D, Layer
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
    def __init__(self, d_model, num_heads, ff_dim, rate=0.1):
        super(TransformerBlock, self).__init__()
        self.att = layers.MultiHeadAttention(num_heads=num_heads, key_dim=d_model)
        self.ffn = models.Sequential([
            layers.Dense(ff_dim, activation="relu"),
            layers.Dense(d_model),
        ])
        self.layernorm1 = layers.LayerNormalization(epsilon=1e-6)
        self.layernorm2 = layers.LayerNormalization(epsilon=1e-6)
        self.dropout1 = layers.Dropout(rate)
        self.dropout2 = layers.Dropout(rate)

    def call(self, inputs, training=False):
        attn_output = self.att(inputs, inputs)
        attn_output = self.dropout1(attn_output, training=training)
        out1 = self.layernorm1(inputs + attn_output)
        ffn_output = self.ffn(out1)
        ffn_output = self.dropout2(ffn_output, training=training)
        return self.layernorm2(out1 + ffn_output)

# Build the transformer model
def build_transformer_model(input_dim, out_shape, d_model, num_heads, ff_dim, num_layers):
    inputs = layers.Input(shape=(input_dim,))

    # Project input to a sequence with shape (batch_size, sequence_length, d_model)
    x = layers.Dense(d_model)(inputs)
    x = layers.Reshape((1, d_model))(x)  # Reshape into (batch_size, sequence_length=1, d_model)

    # Add transformer layers
    for _ in range(num_layers):
        x = TransformerBlock(d_model, num_heads, ff_dim)(x, training=True)

    # Global average pooling
    x = layers.GlobalAveragePooling1D()(x)

    # Output layer: predicting a single number
    outputs = layers.Dense(out_shape)(x)

    model = models.Model(inputs=inputs, outputs=outputs)
    return model


def transformer(in_shape, out_shape):
    model = build_transformer_model(input_dim=in_shape, out_shape=out_shape, d_model=256, num_heads=16, ff_dim=512, num_layers=4)
    model.compile(optimizer=Adam(learning_rate=1e-5), loss='mse', metrics=['mae', r_squared])
    return model

def linear(in_shape, out_shape):
    input_layer = Input(shape=(in_shape,))
    dim = 128
    x = Dense(4*dim, activation='relu', kernel_regularizer=regularizers.l2(1e-4))(input_layer)  # Reduced units
    x = BatchNormalization()(x)
    x = Dropout(0.3)(x)
    x = Dense(2*dim, activation='relu', kernel_regularizer=regularizers.l2(1e-4))(x)  # Reduced units
    x = BatchNormalization()(x)
    x = Dropout(0.3)(x)

    output_layer = Dense(out_shape, activation='linear')(x)

    model = Model(inputs=input_layer, outputs=output_layer)
    model.compile(optimizer=Adam(learning_rate=1e-4), loss='mse', metrics=['mae', r_squared])

    return model

def concat(num_in, max_sequence_length, out_shape):
    vocab_size = 10000  # Vocabulary size for the text data
    embedding_dim = 50  # Embedding dimensions for text data

    # Numerical input branch
    numerical_input = Input(shape=(num_in,), name='numerical_input')
    numerical_dense = Dense(1024, activation='relu')(numerical_input)
    numerical_dense = BatchNormalization()(numerical_dense)

    # Text input branch
    text_input = Input(shape=(max_sequence_length,), name='text_input')

    # Embedding layer with input_length
    embedding_layer = Embedding(input_dim=vocab_size, output_dim=embedding_dim)(text_input)

    lstm_out = LSTM(1024)(embedding_layer)

    # Concatenate numerical and text branches
    combined = Concatenate()([numerical_dense, lstm_out])

    # Dense layers after concatenation
    combined_dense = Dense(1024, activation='relu')(combined)
    combined_dense = BatchNormalization()(combined_dense)
    output = Dense(out_shape, activation='linear')(combined_dense)  # Adjust activation for the task (e.g., regression or classification)

    # Model
    model = Model(inputs=[numerical_input, text_input], outputs=output)
    model.compile(optimizer='adam', loss='binary_crossentropy', metrics=['mae', r_squared])

    model.summary()
    return model

class LearningRecorder(tf.keras.callbacks.Callback):
    def on_train_begin(self, logs=None):
        self.mae = []
        self.val_mae = []
        self.r_squared = []
        self.val_r_squared = []
    
    def on_epoch_end(self, epoch, logs=None):
        self.mae.append(logs.get('mae'))
        self.val_mae.append(logs.get('val_mae'))
        self.r_squared.append(logs.get('r_squared'))
        self.val_r_squared.append(logs.get('val_r_squared'))
        
