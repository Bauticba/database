use('restaurantdb');

// 10. Listar el id del restaurante (restaurant_id) y las calificaciones de los restaurantes donde
// al menos una de sus calificaciones haya sido realizada entre 2014 y 2015 inclusive, y
// que tenga una puntuación (score) mayor a 70 y menor o igual a 90.
//Para consultas sobre arrays, $elemMatch es el equivalente “simple” a decir “al menos un elemento cumple todas estas condiciones” 
// db.restaurants.find(
//   {
//     grades: {
//       $elemMatch: {
//         date: {
//           $gte: new Date('2014-01-01T00:00:00Z'),
//           $lt: new Date('2016-01-01T00:00:00Z')
//         },
//         score: { $gt: 70, $lte: 90 }
//       }
//     }
//   },
//   { _id: 0, restaurant_id: 1, grades: 1 }
// );

// 11. Agregar dos nuevas calificaciones al restaurante cuyo id es "50018608". A continuación
// se especifican las calificaciones a agregar en una sola consulta.
// {
// "date" : ISODate("2019-10-10T00:00:00Z"),
// "grade" : "A",
// "score" : 18
// }
// {
// "date" : ISODate("2020-02-25T00:00:00Z"),
// "grade" : "A",
// "score" : 21
// }

// db.restaurants.updateOne(
//   { restaurant_id: '50018608' },
//   {
//     $push: {
//       grades: {
//         $each: [
//           {
//             date: new Date('2019-10-10T00:00:00Z'),
//             grade: 'A',
//             score: 18
//           },
//           {
//             date: new Date('2020-02-25T00:00:00Z'),
//             grade: 'A',
//             score: 21
//           }
//         ]
//       }
//     }
//   }
// );

db.restaurants.find(
  { restaurant_id: '50018608' },
  { _id: 0, restaurant_id: 1, grades: 1 }
);
