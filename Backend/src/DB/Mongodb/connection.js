import mongoose from 'mongoose';
import config from '../../config.js';

// Sanitiza automáticamente filtros de consulta contra inyección NoSQL ($ne, $gt, etc.)
mongoose.set('sanitizeFilter', true);

export const connectMongoDb = () => {
  mongoose.connect(config.mongo.url)
    .then(() => {
      console.log('MongoDB conectado');
    })
    .catch(err => console.error('Error de conexión a MongoDB:', err));
};

export default connectMongoDb;
