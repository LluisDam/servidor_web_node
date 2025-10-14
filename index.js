const app=require('./app');
const {secret} = process.env;


app.listen(secret, () => {
    console.log(`Servidor escuchando en el puerto ${secret}`)
});
