use('mflix');

// 1. Especificar en la colección users las siguientes reglas de validación: El campo name
// (requerido) debe ser un string con un máximo de 30 caracteres, email (requerido) debe
// ser un string que matchee con la expresión regular: "^(.*)@(.*)\\.(.{2,4})$" ,
// password (requerido) debe ser un string con al menos 50 caracteres.
// agg validacion a una coleccion existente runcommand

// db.runCommand({
//     collMod: 'users',
//     validator : { $jsonSchema :{
//         bsonType : 'object',
//         required : ['name', 'email', 'password'],
//         properties : {
//             name : {
//                 bsonType : 'string',
//                 maxLength : 30,
//             },
//             email : {
//                 bsonType : 'string',
//                 pattern : '^(.*)@(.*)\\.(.{2,4})$'
//             },
//             password : {
//                 bsonType : 'string',
//                 minLength : 50
//             }
//         }
//     }}
// });   

// Insert 5 valid documents
// db.users.insertMany([
//     { name: "John Doe", email: "john.doe@example.com", password: "a".repeat(50) },
//     { name: "Jane Smith", email: "jane.smith@example.com", password: "b".repeat(50) },
//     { name: "Alice Johnson", email: "alice.johnson@example.com", password: "c".repeat(50) },
//     { name: "Bob Brown", email: "bob.brown@example.com", password: "d".repeat(50) },
//     { name: "Charlie Davis", email: "charlie.davis@example.com", password: "e".repeat(50) }
// ]);

// Insert 5 invalid documents
// db.users.insertOne({ name: "John Doe", email: "john.doe@example", password: "a".repeat(50) }); // Invalid email
// db.users.insertOne({ name: "Jane Smith", email: "jane.smith@example.com", password: "short" }); // Password too short
// db.users.insertOne({ name: "Alice Johnson", email: "alice.johnson@example.com" }); // Missing password
// db.users.insertOne({ name: "A very long name that exceeds thirty characters", email: "bob.brown@example.com", password: "d".repeat(50) }); // Name too long
// db.users.insertOne({ email: "charlie.davis@example.com", password: "e".repeat(50) }); // Missing name

// 2. Obtener metadata de la colección users que garantice que las reglas de validación
// fueron correctamente aplicadas.
// db.getCollectionInfos({name : 'users'});

// 3. Especificar en la colección theaters las siguientes reglas de validación: El campo
// theaterId (requerido) debe ser un int y location (requerido) debe ser un object con:
// a. un campo address (requerido) que sea un object con campos street1, city, state
// y zipcode todos de tipo string y requeridos
// b. un campo geo (no requerido) que sea un object con un campo type, con valores
// posibles “Point” o null y coordinates que debe ser una lista de 2 doubles
// Por último, estas reglas de validación no deben prohibir la inserción o actualización de
// documentos que no las cumplan sino que solamente deben advertir.

// db.runCommand({
//   collMod: "theaters",
//   validator: {
//     $jsonSchema: {
//       bsonType: "object",
//       required: [ "theaterId", "location" ],
//       properties: {
//         theaterId: { bsonType: "int" },
//         location: {
//           bsonType: "object",
//           required: [ "address" ],
//           properties: {
//             address: {
//               bsonType: "object",
//               required: [ "street1", "city", "state", "zipcode" ],
//               properties: {
//                 street1: { bsonType: "string" },
//                 city: { bsonType: "string" },
//                 state: { bsonType: "string" },
//                 zipcode: { bsonType: "string" }
//               }
//             },
//             geo: {
//               bsonType: "object",
//               required: [ "type", "coordinates" ],
//               properties: {
//                 type: { enum: [ "Point", null ] },
//                 coordinates: {
//                   bsonType: "array",
//                   minItems: 2,
//                   maxItems: 2,
//                   items: { bsonType: "double" }
//                 }
//               }
//             }
//           }
//         }
//       }
//     }
//   },
//   validationAction: "warn"
// });

//validas
// db.theaters.insertOne({
//   theaterId: NumberInt(9001),
//   location: {
//     address: { street1: "San Martín 100", city: "Rosario", state: "SF", zipcode: "2000" },
//     geo: { type: "Point", coordinates: [ -32.95, -60.65 ] }
//   }
// });

// db.theaters.insertOne({
//   theaterId: NumberInt(9002),
//   location: {
//     address: { street1: "Corrientes 1234", city: "Buenos Aires", state: "BA", zipcode: "1000" },
//     geo: { type: "Point", coordinates: [ -34.6, -58.38 ] }
//   }
// });

// db.theaters.insertOne({
//   theaterId: NumberInt(9003),
//   location: {
//     address: { street1: "Belgrano 55", city: "Córdoba", state: "CB", zipcode: "5000" }
//   }
// });

// db.theaters.insertOne({
//   theaterId: NumberInt(9004),
//   location: {
//     address: { street1: "Italia 480", city: "Mar del Plata", state: "BA", zipcode: "7600" },
//     geo: { type: "Point", coordinates: [ -38.00, -57.55 ] }
//   }
// });

// db.theaters.insertOne({
//   theaterId: NumberInt(9005),
//   location: {
//     address: { street1: "Urquiza 789", city: "Paraná", state: "ER", zipcode: "3100" }
//   }
// });
//invalidas
// db.theaters.insertOne({
//   theaterId: "INVALIDO",
//   location: {
//     address: { street1: "Calle 1", city: "Test", state: "TS", zipcode: "1000" }
//   }
// });

// db.theaters.insertOne({
//   theaterId: NumberInt(9006)
// });

// db.theaters.insertOne({
//   theaterId: NumberInt(9007),
//   location: {
//     address: { street1: "Calle 2", city: "Test", state: "TS" }
//   }
// });

// db.theaters.insertOne({
//   theaterId: NumberInt(9008),
//   location: {
//     address: { street1: 123, city: "Test", state: "TS", zipcode: "2000" },
//     geo: { type: "Point", coordinates: [ -34.6 ] }
//   }
// });

// db.theaters.insertOne({
//   theaterId: NumberInt(9009),
//   location: {
//     address: { street1: "Calle 3", city: "Test", state: "TS", zipcode: "3000" },
//     geo: { type: "Circle", coordinates: [ -34.6, -58.4 ] }
//   }
// });


// 4. Especificar en la colección movies las siguientes reglas de validación: El campo title
// (requerido) es de tipo string, year (requerido) int con mínimo en 1900 y máximo en 3000,
// y que tanto cast, directors, countries, como genres sean arrays de strings sin
// duplicados.
// a. Hint: Usar el constructor NumberInt() para especificar valores enteros a la hora
// de insertar documentos. Recordar que mongo shell es un intérprete javascript y
// en javascript los literales numéricos son de tipo Number (double).

// db.runCommand({
//   collMod: "movies",
//   validator: {
//     $jsonSchema: {
//       bsonType: "object",
//       required: ["title", "year"],
//       properties: {
//         title: { bsonType: "string" },
//         year: { bsonType: "int", minimum: 1900, maximum: 3000 },
//         cast: {
//           bsonType: "array",
//           uniqueItems: true,
//           items: { bsonType: "string" }
//         },
//         directors: {
//           bsonType: "array",
//           uniqueItems: true,
//           items: { bsonType: "string" }
//         },
//         countries: {
//           bsonType: "array",
//           uniqueItems: true,
//           items: { bsonType: "string" }
//         },
//         genres: {
//           bsonType: "array",
//           uniqueItems: true,
//           items: { bsonType: "string" }
//         }
//       }
//     }
//   }
// });

//validos
// db.movies.insertOne({
//   title: "Película Simple 1",
//   year: NumberInt(2000),
//   cast: ["Actor A"],
//   directors: ["Directora A"],
//   countries: ["Argentina"],
//   genres: ["Drama"]
// });

// db.movies.insertOne({
//   title: "Película Simple 2",
//   year: NumberInt(1990),
//   cast: [],
//   directors: ["Director B"],
//   countries: ["Chile"],
//   genres: ["Documental"]
// });

// db.movies.insertOne({
//   title: "Película Simple 3",
//   year: NumberInt(2021),
//   cast: ["Actor C", "Actor D"],
//   directors: ["Director C"],
//   countries: ["España"],
//   genres: ["Comedia"]
// });

// db.movies.insertOne({
//   title: "Película Simple 4",
//   year: NumberInt(1985),
//   cast: ["Actor E"],
//   directors: ["Director D"],
//   countries: ["México"],
//   genres: ["Acción", "Aventura"]
// });

// db.movies.insertOne({
//   title: "Película Simple 5",
//   year: NumberInt(2010),
//   cast: ["Actor F"],
//   directors: ["Directora E"],
//   countries: ["Uruguay"],
//   genres: ["Romance"]
// });

// 5. Crear una colección userProfiles con las siguientes reglas de validación: Tenga un
// campo user_id (requerido) de tipo “objectId”, un campo language (requerido) con alguno
// de los siguientes valores [ “English”, “Spanish”, “Portuguese” ] y un campo
// favorite_genres (no requerido) que sea un array de strings sin duplicados.

db.createCollection("userProfiles", {
  validator: {
    $jsonSchema: {
      bsonType: "object",
      required: ["user_id", "language"],
      properties: {
        user_id: { bsonType: "objectId" },
        language: { enum: ["English", "Spanish", "Portuguese"] },
        favorite_genres: {
          bsonType: "array",
          uniqueItems: true,
          items: { bsonType: "string" }
        }
      }
    }
  }
});
