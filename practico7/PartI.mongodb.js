use('mflix');

//1. Insertar 5 nuevos usuarios en la colección users. Para cada nuevo usuario creado,
//insertar al menos un comentario realizado por el usuario en la colección comments.

// db.user.insertMany([
//     {
//         name: 'User 1',
//         email: 'example1@gmail.com',
//         password: 'password1'
//     },
//     {
//         name: 'User 2',
//         email: 'example2@gmail.com',
//         password: 'password2'
//     },
//     {
//         name: 'User 3',
//         email: 'example3@gmail.com',
//         password: 'password3'
//     },
//     {
//         name: 'User 4',
//         email: 'example4@gmail.com',
//         password: 'password4'
//     },
//     {
//         name: 'User 5',
//         email: 'example5@gmail.com',
//         password: 'password5'
//     }

// ]);

// db.comments.insertMany([
//     {
//         name: 'User 1',
//         email: 'example1@gmail.com',
//         password: 'password1',
//         comment: 'Comment 1'
//     },
//     {
//         name: 'User 2',
//         email: 'example2@gmail.com',
//         password: 'password2',
//         comment: 'Comment 2'
//     },
//     {
//         name: 'User 3',
//         email: 'example3@gmail.com',
//         password: 'password3',
//         comment: 'Comment 3'
//     },
//     {
//         name: 'User 4',
//         email: 'example4@gmail.com',
//         password: 'password4',
//         comment: 'Comment 4'
//     },
//     {
//         name: 'User 5',
//         email: 'example5@gmail.com',
//         password: 'password5',
//         comment: 'Comment 5'
//     }
// ]);

// //2. Listar el título, año, actores (cast), directores y rating de las 10 películas con mayor
// //rating (“imdb.rating”) de la década del 90. ¿Cuál es el valor del rating de la película que
// //tiene mayor rating? (Hint: Chequear que el valor de “imdb.rating” sea de tipo “double”).

// db.movies.find({
//     year: { $gte: 1990, $lt: 2000 }
// }, {
//     title: 1,
//     year: 1,
//     cast: 1,
//     directors: 1,
//     'imdb.rating': 1
// }).sort({ 'imdb.rating': -1 }).limit(10); //-1 descendente

//3. Listar el nombre, email, texto y fecha de los comentarios que la película con id
//(movie_id) ObjectId("573a1399f29313caabcee886") recibió entre los años 2014 y 2016
//inclusive. Listar ordenados por fecha. Escribir una nueva consulta (modificando la
//anterior) para responder ¿Cuántos comentarios recibió?

// db.comments.find({
//     movie_id: ObjectId("573a1399f29313caabcee886"),
//     date: { $gte: ISODate('2014-01-01'), $lt: ISODate('2017-01-01') }
// }, {
//     name: 1,
//     email: 1,
//     text: 1,
//     date: 1
// }).sort({ date: 1 });

// db.comments.find({
//     movie_id: ObjectId("573a1399f29313caabcee886"),
//     date: { $gte: ISODate('2014-01-01'), $lt: ISODate('2017-01-01') }
// }).count();

//4. Listar el nombre, id de la película, texto y fecha de los 3 comentarios más recientes
//realizados por el usuario con email patricia_good@fakegmail.com.

// db.comments.find({
//     email: 'patricia_good@fakegmail.com'
// }, {
//     name: 1,
//     movie_id: 1,
//     text: 1,
//     date: 1
// }).sort({date: -1}).limit(3);

// 5. Listar el título, idiomas (languages), géneros, fecha de lanzamiento (released) y número
// de votos (“imdb.votes”) de las películas de géneros Drama y Action (la película puede
// tener otros géneros adicionales), que solo están disponibles en un único idioma y por
// último tengan un rating (“imdb.rating”) mayor a 9 o bien tengan una duración (runtime)
// de al menos 180 minutos. Listar ordenados por fecha de lanzamiento y número de
// votos

// db.movies.find({
//     genres: { $all: ['Drama', 'Action']},
//     languages: { $size: 1},
//     $or: [
//         { 'imdb.rating': { $gt: 9} },
//         { runtime: { $gte: 180 } }
//     ]
// }, {
//     title: 1,
//     lenguages: 1,
//     generes: 1,
//     released: 1,
//     'imdb.votes': 1
// }).sort({ released: -1, 'imdb.votes': 1});

// $or: acepta un array de condiciones y cumple si al menos una es verdadera.
// $in: compara un valor contra una lista; pasa si el valor aparece en el array. 
// $regex: aplica una expresión regular (como en búsquedas de texto).

// 6. Listar el id del teatro (theaterId), estado (“location.address.state”), ciudad
// (“location.address.city”), y coordenadas (“location.geo.coordinates”) de los teatros que
// se encuentran en algunos de los estados "CA", "NY", "TX" y el nombre de la ciudades
// comienza con una ‘F’. Listar ordenados por estado y ciudad.


// db.theaters.find({
//     'location.address.state' :{ $in: ['CA', 'NY', 'TX'] },
//     'location.address.city' : {$regex: /^F/ }
// }, {
//     _id: 0,
//     theaterId: 1,
//     'location.address.state': 1,
//     'location.address.city': 1,
//     'location.geo.coordinates': 1
// }).sort({'location.address.state': 1, 'location.address.city': 1});

// 7. Actualizar los valores de los campos texto (text) y fecha (date) del comentario cuyo id es
// ObjectId("5b72236520a3277c015b3b73") a "mi mejor comentario" y fecha actual
// respectivamente

// db.comments.updateOne(
//   { 
//     _id: ObjectId('5b72236520a3277c015b3b73') 
// },
//   {
//     $set: {
//       text: 'mi mejor comentario',
//       date: new Date()
//     }
//   }
// );

// // para verlo
// db.comments.find(
//   { _id: ObjectId('5b72236520a3277c015b3b73') },
//   { text: 1, date: 1, _id: 0 }
// );

// 8. Actualizar el valor de la contraseña del usuario cuyo email es
// joel.macdonel@fakegmail.com a "some password". La misma consulta debe poder
// insertar un nuevo usuario en caso que el usuario no exista. Ejecute la consulta dos
// veces. ¿Qué operación se realiza en cada caso? (Hint: usar upserts).

// db.users.updateOne({
//     email: 'joel.macdonel@fakegmail.com'
// }, {
//     $set: {
//         password: 'some password'
//     }
// }, {
//     upsert: true
// });

// para verlo
// db.users.find(
//   { email: 'joel.macdonel@fakegmail.com' },
//   { _id: 0, name: 1, email: 1, password: 1 }
// );

//upsert: Inserta un documento nuevo si el filtro no encuentra coincidencias. El documento insertado será la combinación del filtro (sin operadores) y lo que pongas en la operación ($set, etc.). El resultado reporta upsertedId.

// 9. Remover todos los comentarios realizados por el usuario cuyo email es
// victor_patel@fakegmail.com durante el año 1980.

// db.coments.deleteMany({
//     email: 'victor_patel@fakegmail.com',
//     date: { $gte: ISODate('1980-01-01'), $lt: ISODate('1981-01-01')}
// });

db.comments.deleteMany({
    email: 'victor_patel@fakegmail.com',
    date: { $gte: ISODate('1980-01-01'), $lt: ISODate('1981-01-01') }
});
