//use('mflix')

//1.​ Cantidad de cines (theaters) por estado.
//$group
//Agrupa los documentos por una expresión especificada y aplica las expresiones acumuladoras

// db.theaters.aggregate([
//     {
//         $group: {
//             _id: '$location.address.state',
//             count: { $sum: 1},
//         },
//     },
// ]);

// 2.​ Cantidad de estados con al menos dos cines (theaters) registrados.
// db.theaters.aggregate([
//     {
//         $group: {
//             _id: '$location.address.state',
//             count: { $sum: 1},
//         },
//     },
//     {
//         $match: {
//             count: { $gte: 2},
//         },
//     }, {

//         $count: 'count'
//     },
// ])

// 3.​ Cantidad de películas dirigidas por "Louis Lumière". Se puede responder sin pipeline de
// agregación, realizar ambas queries.

// db.movies.find({ directors: 'Louis Lumière'}).count();

// db.movies.aggregate([
//     {
//         $match: {
//             directors: 'Louis Lumière',
//         },
//     },
//     {
//         $count: 'count',
//     },
// ]);

// 4.​ Cantidad de películas estrenadas en los años 50 (desde 1950 hasta 1959). Se puede
// responder sin pipeline de agregación, realizar ambas queries.

// db.movies.aggregate([
//     {
//         $match: {
//             year: { $gte: 1950, $lte: 1959},
//         },
//     },
//     {
//         $count: 'count',
//     },
// ]);

//db.movies.find({ year: {$gte: 1950, $lte: 1959}}).count();

// 5.​ Listar los 10 géneros con mayor cantidad de películas (tener en cuenta que las películas
// pueden tener más de un género). Devolver el género y la cantidad de películas. Hint:
// unwind puede ser de utilidad
//$unwind
//Deconstruye un campo arreglo en el documento y crea documentos separados para cada elemento en el arreglo


// db.movies.aggregate([
//     {$unwind: '$genres'},
//     {$group: { _id: '$genres',count: { $sum: 1 }}},
//     {$sort: { count: -1}},
//     {$limit: 10},
// ]);

// 6.​ Top 10 de usuarios con mayor cantidad de comentarios, mostrando Nombre, Email y
// Cantidad de Comentarios.
//$project
//Cambia la forma de cada documento

// db.comments.aggregate([
//     {
//         $group: {
//             _id: { name: '$name', email: '$email'},
//             count: { $sum: 1},
//         },
//     },
//     {
//         $sort: { count: -1}
//     },
//     {
//         $limit: 10
//     },
//     {
//         $project: {
//             _id: 0,
//             name: '$_id.name',
//             email: '$_id.email',
//             count: 1
//         }
//     }
// ]);

// 7.​ Ratings de IMDB promedio, mínimo y máximo por año de las películas estrenadas en
// los años 80 (desde 1980 hasta 1989), ordenados de mayor a menor por promedio del
// año.

// use('mflix');
// db.movies.aggregate([
//   { $match: { year: { $gte: 1980, $lte: 1989 } } },
//   { $addFields: { ratingNum: { $convert: { input: "$imdb.rating", to: "double", onError: null, onNull: null } } } },
//   { $group: {
//       _id: "$year",
//       avg: { $avg: "$ratingNum" },
//       min: { $min: "$ratingNum" },
//       max: { $max: "$ratingNum" }
//     }
//   },
//   { $sort: { avg: -1 } }
// ]);

// 8.​ Título, año y cantidad de comentarios de las 10 películas con más comentarios.

// db.movies.aggregate([
//     {
//         $lookup : {
//             from: 'comments',
//             localField: '_id',
//             foreignField: 'movie_id',
//             as : 'comments'
//         }
//     },
//     {
//         $project : {
//             _id:0,
//             title: 1,
//             year:1,
//             count: {$size : '$comments'}
//         }
//     },{
//         $sort : { count: -1}
//     },{
//         $limit: 10
//     }
// ]);
// 9.​ Crear una vista con los 5 géneros con mayor cantidad de comentarios, junto con la
// cantidad de comentarios.
// db.createView('mostCommentsGeneres1', 'comments', [
//     {
//         $lookup: {
//             from: 'movies',
//             localField: 'movie_id',
//             foreignField: '_id',
//             as: 'movie'
//         }
//     },
//     {
//         $unwind: '$movie'
//     },
//     {
//         $group: {
//             _id: '$movie.genres',
//             count: { $sum: 1}
//         }
//     },
//     {
//         $sort: { count: -1}
//     },
//     {
//         $limit: 5
//     }
// ]);

//db.mostCommentsGeneres1.drop();

//db.mostCommentsGeneres1.find();

// 10.​Listar los actores (cast) que trabajaron en 2 o más películas dirigidas por "Jules Bass".
// Devolver el nombre de estos actores junto con la lista de películas (solo título y año)
// dirigidas por “Jules Bass” en las que trabajaron.
// a.​ Hint1: addToSet
// b.​ Hint2: {'name.2': {$exists: true}} permite filtrar arrays con al menos 2
// elementos, entender por qué.
// c.​ Hint3: Puede que tu solución no use Hint1 ni Hint2 e igualmente sea correcta
// db.movies.aggregate([
//   {
//     $match : {
//         directors : 'Jules Bass'
//     }
//   },
//   {
//     $project : {cast : 1, title : 1, year : 1} 
//   },
//   {
//     $unwind : '$cast'
//   },
//   {
//     $group :{
//       _id : '$cast',
//       movies : {$addToSet : {title : '$title', year : '$year'}}
//     }
//   },
//   {
//     $match : {$expr : {$gte : [{$size : '$movies'}, 2]}}
//   },
// ])

// 11.​Listar los usuarios que realizaron comentarios durante el mismo mes de lanzamiento de
// la película comentada, mostrando Nombre, Email, fecha del comentario, título de la
// película, fecha de lanzamiento. HINT: usar $lookup con multiple condiciones

// db.comments.aggregate([
//   {
//     $lookup: {
//       from: 'movies',
//       let: { movieId: '$movie_id', commentDate: '$date' },
//       pipeline: [
//         {
//           $match: {
//             $expr: {
//               $and: [
//                 { $eq: ['$_id', '$$movieId'] },
//                 { $eq: [{ $month: '$released' }, { $month: '$$commentDate' }] },
//                 { $eq: [{ $year: '$released' }, { $year: '$$commentDate' }] }
//               ]
//             }
//           }
//         }
//       ],
//       as: 'movie'
//     }
//   },
//   { $unwind: '$movie' },
//   {
//     $project: {
//       _id: 0,
//       name: 1,
//       email: 1,
//       commentDate: '$date',
//       movieTitle: '$movie.title',
//       releaseDate: '$movie.release_date'
//     }
//   }
// ]);
// 12.​Listar el id y nombre de los restaurantes junto con su puntuación máxima, mínima y la
// suma total. Se puede asumir que el restaurant_id es único.
// a.​ Resolver con $group y accumulators.
use('restaurantdb');
// db.restaurants.aggregate([
//   { $unwind: '$grades' },
//   {
//     $group: {
//       _id: { restaurant_id: '$restaurant_id', name: '$name' },
//       maxScore: { $max: '$grades.score' },
//       minScore: { $min: '$grades.score' },
//       totalScore: { $sum: '$grades.score' }
//     }
//   },
//   {
//     $project: {
//       _id: 0,
//       restaurant_id: '$_id.restaurant_id',
//       name: '$_id.name',
//       maxScore: 1,
//       minScore: 1,
//       totalScore: 1
//     }
//   }
// ]);

// // b.​ Resolver con expresiones sobre arreglos (por ejemplo, $sum) pero sin $group.
// db.restaurants.aggregate([
//   {
//     $project: {
//       _id: 0,
//       restaurant_id: 1,
//       name: 1,
//       scoreList: {
//         $map: {
//           input: '$grades',
//           as: 'g',
//           in: '$$g.score'
//         }
//       }
//     }
//   },
//   {
//     $project: {
//       restaurant_id: 1,
//       name: 1,
//       maxScore: { $max: '$scoreList' },
//       minScore: { $min: '$scoreList' },
//       totalScore: { $sum: '$scoreList' }
//     }
//   }
// ]);
// // c.​ Resolver como en el punto b) pero usar $reduce para calcular la puntuación
// // total.
// db.restaurants.aggregate([
//   {
//     $project: {
//       _id: 0,
//       restaurant_id: 1,
//       name: 1,
//       scoreList: {
//         $map: {
//           input: '$grades',
//           as: 'g',
//           in: '$$g.score'
//         }
//       }
//     }
//   },
//   {
//     $project: {
//       restaurant_id: 1,
//       name: 1,
//       maxScore: { $max: '$scoreList' },
//       minScore: { $min: '$scoreList' },
//       totalScore: {
//         $reduce: {
//           input: '$scoreList',
//           initialValue: 0,
//           in: { $add: ['$$value', '$$this'] }
//         }
//       }
//     }
//   }
// ]);


// // d.​ Resolver con find.
// db.restaurants.find({}, { restaurant_id: 1, name: 1, grades: 1, _id: 0 })
//   .map(doc => {
//     const scores = doc.grades.map(g => g.score);
//     return {
//       restaurant_id: doc.restaurant_id,
//       name: doc.name,
//       maxScore: Math.max(...scores),
//       minScore: Math.min(...scores),
//       totalScore: scores.reduce((acc, s) => acc + s, 0)
//     };
//   });


// 13.​Actualizar los datos de los restaurantes añadiendo dos campos nuevos.
// a.​ "average_score": con la puntuación promedio

// db.restaurants.updateMany(
//   {},
//   [
//     {
//       $set: {
//         average_score: { $avg: '$grades.score' }
//       }
//     }
//   ]
// );
// ckeck-> db.restaurants.findOne({}, { restaurant_id: 1, average_score: 1 })
// b.​ "grade": con "A" si "average_score" está entre 0 y 13,
// con "B" si "average_score" está entre 14 y 27
// con "C" si "average_score" es mayor o igual a 28
// Se debe actualizar con una sola query.
// a.​ HINT1. Se puede usar pipeline de agregación con la operación update
// b.​ HINT2. El operador $switch o $cond pueden ser de ayuda.

// db.restaurants.updateMany(
//   {},
//   [
//     {
//       $set: {
//         average_score: { $avg: '$grades.score' }
//       }
//     },
//     {
//       $set: {
//         grade: {
//           $cond: [
//             { $lte: ['$average_score', 13] },
//             'A',
//             {
//               $cond: [
//                 {
//                   $and: [
//                     { $gte: ['$average_score', 14] },
//                     { $lte: ['$average_score', 27] }
//                   ]
//                 },
//                 'B',
//                 'C'
//               ]
//             }
//           ]
//         }
//       }
//     }
//   ]
// );

db.restaurants.findOne({}, { restaurant_id: 1, average_score: 1, grade: 1 })

