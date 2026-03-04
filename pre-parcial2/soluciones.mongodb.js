// Select the database to use.
use('university');

// 1. Buscar los documentos donde el alumno tiene:
// (i) un puntaje mayor o igual a 80 en "exam" o bien un puntaje mayor o igual a 90 en
// "quiz" y
// (ii) un puntaje mayor o igual a 60 en todos los "homework" (en otras palabras no
// tiene un puntaje menor a 60 en algún "homework")
// Se debe mostrar todos los campos excepto el _id, ordenados por el id de la clase y
// id del alumno en orden descendente y ascendente respectivamente..

// db.grades.find({
//     $and: [
//         {
//             $or: [
//                 {scores: {$elemMatch: {type: 'exam',score:{$gte: 80}}}},
//                 {scores: {$elemMatch: {type: 'quiz',score:{$gte: 90}}}}
//             ]
//         },
//         {
//             scores: {
//                 $not: {
//                     $elemMatch: {type: 'homework',score: {$lt: 60}}
//                 }
//             }
//         }
//     ]
// }, 
// {
//     _id: 0
// }).sort({'class_id': -1,'student_id': 1})

// 2. Calcular el puntaje mínimo, promedio, y máximo que obtuvo el alumno en las clases
// 20, 220, 420. El resultado debe mostrar además el id de la clase y el id del alumno,
// ordenados por alumno y clase en orden ascendentes.

// db.grades.aggregate([
//     {$match: {class_id: {$in: [20,220,420]}}},
//     {$unwind: "$scores"},
//     {$group: {
//         _id:{student_id: "$student_id",class_id: "$class_id"},
//         min_score: {$min: "$scores.score"},
//         avg_score: {$avg: "$scores.score"},
//         max_score: {$max: "$scores.score"}
//     }},
//     {$sort: {'_id.student_id': 1,'_id.class_id': 1}},
//     {$project: {
//         _id: 0,
//         student_id: "$_id.student_id",
//         class_id: "$_id.class_id",
//         min_score: 1,
//         avg_score: 1,
//         max_score: 1
//     }}
// ])

// 3. Para cada clase listar el puntaje máximo de las evaluaciones de tipo "exam" y el
// puntaje máximo de las evaluaciones de tipo "quiz". Listar en orden ascendente por el
// id de la clase. HINT: El operador $filter puede ser de utilidad.

// db.grades.aggregate([
//     {$group: {
//         _id: {class_id: "$class_id"},
//         max_exam_score: {
//             $max: {
//                 $filter: {
//                     input: "$scores", 
//                     as: "score", 
//                     cond: {$eq: ["$$score.type", "exam"]}
//                 }}
//         },
//         max_quiz_score: {
//             $max: {
//                 $filter: {
//                     input: "$scores", 
//                     as: "score", 
//                     cond: {$eq: ["$$score.type", "quiz"]}
//                 }}
//         }
//     }},
//     {$sort: {_id: 1}},
//     {$project: {
//         _id: 0,
//         class_id: "$_id.class_id",
//         max_exam_score: {$arrayElemAt: ["$max_exam_score.score", 0]},
//         max_quiz_score: {$arrayElemAt: ["$max_quiz_score.score", 0]}
//     }}
// ])

// // 4. Crear una vista "top10students" que liste los 10 estudiantes con los mejores
// // promedios.

// db.createView(
//     "top10students",
//     "grades",
//     [
//         {$unwind: "$scores" },
//         {$group: {
//                     _id: { student_id: "$student_id" },
//                     avg_score: { $avg: "$scores.score" }
//                 }
//         },
//         {$sort: { avg_score: -1 }},
//         {$limit: 10}
//     ]
// )

// db.top10students.find()

// // 5. Actualizar los documentos de la clase 339, agregando dos nuevos campos: el
// // campo "score_avg" que almacena el puntaje promedio y el campo "letter" que tiene
// // el valor "NA" si el puntaje promedio está entre [0, 60), el valor "A" si el puntaje
// // promedio está entre [60, 80) y el valor "P" si el puntaje promedio está entre [80, 100].
// // HINTS: (i) para actualizar se puede usar pipeline de agregación. (ii) El operador
// // $cond o $switch pueden ser de utilidad.

// db.grades.updateMany(
//     {class_id: 339},
//     [
//         {
//             $set: {
//                 score_avg: {$avg: "$scores.score"},
//                 letter: {
//                     $switch: {
//                         branches: [
//                             {case: {$lt: [{$avg: "$scores.score"},60]}, then: "NA"},
//                             {case: {$lt: [{$avg: "$scores.score"},80]}, then: "A"}
//                         ],
//                         default: "P"
//                     }
//                 }
//             }
//         }
//     ]
// )

//db.grades.find({ class_id: 339 })

// // 6. (a) Especificar reglas de validación en la colección grades para todos sus campos y
// // subdocumentos anidados. Inferir los tipos y otras restricciones que considere
// // adecuados para especificar las reglas a partir de los documentos de la colección.

// db.runCommand({
//     collMod: "grades",
//     validator: {
//         $jsonSchema: {
//             bsonType: "object",
//             required: ["student_id", "class_id"],
//             properties: {
//                 student_id: {
//                     bsonType: "int",
//                     description: "student_id must be an integer and is required"
//                 },
//                 class_id: {
//                     bsonType: "int",
//                     description: "class_id must be an integer and is required"
//                 },
//                 scores: {
//                     bsonType: "array",
//                     items: {
//                         bsonType: "object",
//                         required: ["type", "score"],
//                         properties: {
//                             type: {
//                                 enum: ["exam", "quiz", "homework"],
//                                 description: "can only be one of the enum values"
//                             },
//                             score: {
//                                 bsonType: "double",
//                                 minimum: 0,
//                                 maximum: 100,
//                                 description: "must be a double in the range [0, 100]"
//                             }
//                         }
//                     },
//                     description: "must be an array"
//                 }
//             }
//         }
//     },
//     validationLevel: "strict",
//     validationAction: "error"
// })

// // 6. (b) Testear la regla de validación generando dos casos de fallas en la regla de
// // validación y un caso de éxito en la regla de validación. Aclarar en la entrega cuales
// // son los casos y por qué fallan y cuales cumplen la regla de validación. Los casos no
// // deben ser triviales, es decir los ejemplos deben contener todos los campos.

// // Cumple la regla  de validacion
// db.grades.insertOne({
//     student_id: 1,
//     class_id: 101,
//     scores: [
//         {type: "exam", score: 85.532323},
//         {type: "quiz", score: 92.04332321323},
//         {type: "homework", score: 78.032432423}
//     ]
// })

// // No cumple la regla de validación porque el puntaje del examen es mayor a 100
// db.grades.insertOne({
//     student_id: 2,
//     class_id: 102,
//     scores: [
//         {type: "exam", score: 105.32434320},
//         {type: "quiz", score: 88.03243242},
//         {type: "homework", score: 75.032432}
//     ]
// })

// // No cumple la regla de validación porque el tipo de evaluación "error!" no es válido
// db.grades.insertOne({
//     student_id: 3,
//     class_id: 103,
//     scores: [
//         {type: "error!", score: 85.0},
//         {type: "quiz", score: 90.0},
//         {type: "homework", score: 80.0}
//     ]
// })