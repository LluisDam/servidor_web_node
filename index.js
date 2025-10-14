const secret = process.env.SECRET;

if (!secret) {
    console.error('No se encontró la variable de entorno SECRET.');
    process.exit(1);
}

console.log('El valor del secret es:', secret);