var db = require('./db');

const Post = db.sequelize.define('postagens', {
    titulo: {type: db.Sequelize.STRING},
    conteudo: {type: db.Sequelize.TEXT}
})

// Sincroniza o modelo com o banco de dados
// Comente a linha abaixo para não recriar a tabela toda vez que o servidor iniciar
// Se a tabela já existir, ela não será recriada

// Post.sync({force: true}).then(() => {
//     console.log('Tabela Postagens criada com sucesso!');
// }).catch((error) => {
//     console.error('Erro ao criar a tabela Postagens:', error);
// });

module.exports = Post;