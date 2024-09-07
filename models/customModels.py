import pandas as pd
from sklearn.model_selection import train_test_split
from sklearn.preprocessing import StandardScaler
import tensorflow as tf
from tensorflow.keras import Model, regularizers
from tensorflow.keras.layers import Dense, Input, Flatten, MultiHeadAttention, LayerNormalization, Reshape, Dropout, Embedding
import tensorflow.keras.backend as K
from tensorflow.keras.losses import CategoricalCrossentropy
from tensorflow.keras.optimizers import Adam
from tensorflow.keras.layers import BatchNormalization

def r_squared(y_true, y_pred):
    ss_res = K.sum(K.square(y_true - y_pred)) 
    ss_tot = K.sum(K.square(y_true - K.mean(y_true))) 
    return 1 - ss_res / (ss_tot + K.epsilon())

def transformer(in_shape, out_shape):
    input_layer = Input(shape=(in_shape,))
    
    embedding = Dense(512, activation='relu', kernel_regularizer=regularizers.l2(1e-4))(input_layer)  # Reduced units
    embedding = Dropout(0.4)(embedding)
    embedding = Reshape((1, 512))(embedding)

    # Positional Encoding
    position = tf.range(start=0, limit=512, delta=1)
    pos_embedding = Embedding(input_dim=512, output_dim=512)(position)
    embedding += pos_embedding

    attention = MultiHeadAttention(num_heads=8, key_dim=512)(embedding, embedding)
    attention = Dropout(0.3)(attention)  # Added dropout in attention layer
    attention = LayerNormalization(epsilon=1e-6)(attention)

    x = Dense(512, activation='relu', kernel_regularizer=regularizers.l2(1e-4))(attention)
    x = Dropout(0.4)(x)
    x = Dense(256, activation='relu', kernel_regularizer=regularizers.l2(1e-4))(x)  # Reduced units

    output_from_encoder = LayerNormalization(epsilon=1e-6)(x)
    flattened_output = Flatten()(output_from_encoder)

    output_layer = Dense(out_shape)(flattened_output)

    model = Model(inputs=input_layer, outputs=output_layer)
    model.compile(optimizer=Adam(learning_rate=1e-4), loss='mse', metrics=[r_squared])

    return model

def linear(in_shape, out_shape):
    input_layer = Input(shape=(in_shape,))
    
    x = Dense(512, activation='relu', kernel_regularizer=regularizers.l2(1e-4))(input_layer)  # Reduced units
    x = BatchNormalization()(x)
    x = Dropout(0.4)(x)
    x = Dense(256, activation='relu', kernel_regularizer=regularizers.l2(1e-4))(x)  # Reduced units
    x = BatchNormalization()(x)
    x = Dropout(0.4)(x)

    output_layer = Dense(out_shape)(x)

    model = Model(inputs=input_layer, outputs=output_layer)
    model.compile(optimizer=Adam(learning_rate=1e-4), loss='mse', metrics=[r_squared])

    return model

class LearningRecorder(tf.keras.callbacks.Callback):
    def on_train_begin(self, logs=None):
        self.r_squared = []
        self.val_r_squared = []
    
    def on_epoch_end(self, epoch, logs=None):
        self.r_squared.append(logs.get('r_squared'))
        self.val_r_squared.append(logs.get('val_r_squared'))