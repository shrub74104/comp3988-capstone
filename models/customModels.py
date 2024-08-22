import pandas as pd
from sklearn.model_selection import train_test_split
from sklearn.preprocessing import StandardScaler
import tensorflow as tf
from tensorflow.keras import Model
from tensorflow.keras.layers import Dense, Input, Flatten, MultiHeadAttention, LayerNormalization, Reshape
import tensorflow.keras.backend as K

def r_squared(y_true, y_pred):
    ss_res = K.sum(K.square(y_true - y_pred)) 
    ss_tot = K.sum(K.square(y_true - K.mean(y_true))) 
    return 1 - ss_res / (ss_tot + K.epsilon())

def transformer(in_shape, out_shape):

    input_layer = Input(shape=(in_shape,))
    embedding = Dense(64)(input_layer)
    embedding = Reshape((1, 64))(embedding)

    attention = MultiHeadAttention(num_heads=2, key_dim=64)(embedding, embedding)

    attention = LayerNormalization(epsilon=1e-6)(attention)
    x = Dense(128, activation='relu')(attention)
    x = Dense(64)(x)

    output_from_encoder = LayerNormalization(epsilon=1e-6)(x)

    flattened_output = Flatten()(output_from_encoder)

    output_layer = Dense(out_shape)(flattened_output)
    model = Model(inputs=input_layer, outputs=output_layer)

    model.compile(optimizer='adam', loss='mse', metrics=[r_squared])

    return model

def linear(in_shape, out_shape):

    input_layer = Input(shape=(in_shape,))
    x = Dense(64, activation='relu')(input_layer)
    x = Dense(32, activation='relu')(x)


    output_layer = Dense(out_shape)(x)
    model = Model(inputs=input_layer, outputs=output_layer)
    model.compile(optimizer='adam', loss='mse', metrics=[r_squared])
    return model

class LearningRecorder(tf.keras.callbacks.Callback):
    def on_train_begin(self, logs=None):
        self.r_squared = []
        self.val_r_squared = []
    
    def on_epoch_end(self, epoch, logs=None):
        self.r_squared.append(logs.get('r_squared'))
        self.val_r_squared.append(logs.get('val_r_squared'))