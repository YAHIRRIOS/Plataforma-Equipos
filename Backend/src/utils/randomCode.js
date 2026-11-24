import crypto from 'node:crypto';

export const generarCodigo = () => crypto.randomInt(100000, 1000000).toString();

export default generarCodigo;
