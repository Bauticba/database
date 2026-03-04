DROP DATABASE IF EXISTS showhub;
CREATE DATABASE IF NOT EXISTS showhub;
USE showhub;

-- ===== CLIENTE =====
CREATE TABLE IF NOT EXISTS Cliente (
    ClienteID INT AUTO_INCREMENT PRIMARY KEY,
    Nombre VARCHAR(15) NOT NULL,
    Apellido VARCHAR(45) NOT NULL,
    Correo_electronico VARCHAR(45) NOT NULL UNIQUE,
    Contrasena VARCHAR(45) NOT NULL,
    FechaDeNacimiento DATE NOT NULL,
    Sexo ENUM('Masculino', 'Femenino') NOT NULL,
    NombreDeUsuario VARCHAR(45) NOT NULL UNIQUE,  
    FechaSuscripcion DATE NOT NULL,
    Telefono VARCHAR(20) NOT NULL,               
    Plan ENUM('Basico', 'Estandar', 'Premium') NOT NULL
);

-- ===== EMPLEADO =====
CREATE TABLE IF NOT EXISTS Empleado (
    EmpleadoID INT AUTO_INCREMENT PRIMARY KEY,
    Nombre VARCHAR(15) NOT NULL,
    Apellido VARCHAR(45) NOT NULL,
    Correo_electronico VARCHAR(45) NOT NULL UNIQUE, 
    Contrasena VARCHAR(45) NOT NULL
);

-- Teléfonos de empleados
CREATE TABLE IF NOT EXISTS EmpleadoTelefono (
    TelefonoID INT AUTO_INCREMENT PRIMARY KEY,
    EmpleadoID INT NOT NULL,
    Telefono VARCHAR(20) NOT NULL,  
    TipoTelefono ENUM('Principal', 'Secundario', 'Emergencia') DEFAULT 'Principal',
    FOREIGN KEY (EmpleadoID) REFERENCES Empleado(EmpleadoID)
        ON DELETE CASCADE /* si se borra el empleado borran sus telefonos */
        ON UPDATE CASCADE /* si se cambia el id del empleado se actualiza aca*/
);

-- Roles
CREATE TABLE IF NOT EXISTS Rol (
    RolID INT AUTO_INCREMENT PRIMARY KEY,
    NombreRol VARCHAR(100) NOT NULL UNIQUE
);

-- Empleado-Rol (M:N)
CREATE TABLE IF NOT EXISTS EmpleadoRol (
    EmpleadoID INT NOT NULL,
    RolID INT NOT NULL,
    FechaAsignacion DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,  
    PRIMARY KEY (EmpleadoID, RolID),
    FOREIGN KEY (EmpleadoID) REFERENCES Empleado(EmpleadoID) ON DELETE CASCADE, /*si borras el empleado se borra automaticamente sus telefonos*/
    FOREIGN KEY (RolID) REFERENCES Rol(RolID) ON DELETE RESTRICT /* no se borra un rol si esta asignado*/
);

-- ===== REFERENCIAS DE CONTENIDO =====
CREATE TABLE IF NOT EXISTS Genero (
    GeneroID INT AUTO_INCREMENT PRIMARY KEY,
    NombreGenero VARCHAR(50) NOT NULL UNIQUE
);

CREATE TABLE IF NOT EXISTS Productora (
    ProductoraID INT AUTO_INCREMENT PRIMARY KEY,
    NombreProductora VARCHAR(100) NOT NULL UNIQUE
);

CREATE TABLE IF NOT EXISTS CadenaTV (
    CadenaID INT AUTO_INCREMENT PRIMARY KEY,
    NombreCadena VARCHAR(50) NOT NULL UNIQUE
);

CREATE TABLE IF NOT EXISTS Actor (
    ActorID INT AUTO_INCREMENT PRIMARY KEY,
    Nombre VARCHAR(50) NOT NULL,
    Apellido VARCHAR(50) NOT NULL,
    FechaDeNacimiento DATE,
    Sexo ENUM('Masculino', 'Femenino') NOT NULL,
    SitioWebOficial VARCHAR(200)
);

CREATE TABLE IF NOT EXISTS Director (
    DirectorID INT AUTO_INCREMENT PRIMARY KEY,
    Nombre VARCHAR(50) NOT NULL,
    Apellido VARCHAR(50) NOT NULL,
    FechaDeNacimiento DATE,
    Sexo ENUM('Masculino', 'Femenino') NOT NULL,
    SitioWebOficial VARCHAR(200)
);

-- ===== PELÍCULA Y PROGRAMA =====
CREATE TABLE IF NOT EXISTS Pelicula (
    PeliculaID INT AUTO_INCREMENT PRIMARY KEY,
    Titulo VARCHAR(200) NOT NULL,
    Descripcion TEXT,
    Duracion INT NOT NULL,
    FechaLanzamiento DATE NOT NULL,
    ProductoraID INT NOT NULL,
    FOREIGN KEY (ProductoraID) REFERENCES Productora(ProductoraID)
);

CREATE TABLE IF NOT EXISTS ProgramaTV (
    ProgramaID INT AUTO_INCREMENT PRIMARY KEY,
    Titulo VARCHAR(200) NOT NULL,
    Descripcion TEXT,
    ProductoraID INT NOT NULL,
    CadenaID INT NOT NULL,
    FOREIGN KEY (ProductoraID) REFERENCES Productora(ProductoraID),
    FOREIGN KEY (CadenaID) REFERENCES CadenaTV(CadenaID)
);

CREATE TABLE IF NOT EXISTS Temporada (
    TemporadaID INT AUTO_INCREMENT PRIMARY KEY,
    ProgramaID INT NOT NULL,
    NumeroTemporada INT NOT NULL,
    AnoTemporada YEAR NOT NULL,
    FOREIGN KEY (ProgramaID) REFERENCES ProgramaTV(ProgramaID),
    UNIQUE KEY (ProgramaID, NumeroTemporada)
);

CREATE TABLE IF NOT EXISTS Episodio (
    EpisodioID INT AUTO_INCREMENT PRIMARY KEY,
    TemporadaID INT NOT NULL,
    Titulo VARCHAR(200) NOT NULL,
    Descripcion TEXT,
    Duracion INT NOT NULL,
    FechaLanzamiento DATE NOT NULL,
    NumeroEpisodio INT NOT NULL,
    FOREIGN KEY (TemporadaID) REFERENCES Temporada(TemporadaID),
    UNIQUE KEY (TemporadaID, NumeroEpisodio)
);

-- ===== RELACIONES M:N =====
CREATE TABLE IF NOT EXISTS PeliculaGenero (
    PeliculaID INT NOT NULL,
    GeneroID INT NOT NULL,
    PRIMARY KEY (PeliculaID, GeneroID),
    FOREIGN KEY (PeliculaID) REFERENCES Pelicula(PeliculaID) ON DELETE CASCADE,
    FOREIGN KEY (GeneroID) REFERENCES Genero(GeneroID) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS ProgramaGenero (
    ProgramaID INT NOT NULL,
    GeneroID INT NOT NULL,
    PRIMARY KEY (ProgramaID, GeneroID),
    FOREIGN KEY (ProgramaID) REFERENCES ProgramaTV(ProgramaID) ON DELETE CASCADE,
    FOREIGN KEY (GeneroID) REFERENCES Genero(GeneroID) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS PeliculaActor (
    PeliculaID INT NOT NULL,
    ActorID INT NOT NULL,
    TipoActuacion ENUM('Protagonista', 'Secundario') NOT NULL,
    PRIMARY KEY (PeliculaID, ActorID),
    FOREIGN KEY (PeliculaID) REFERENCES Pelicula(PeliculaID) ON DELETE CASCADE,
    FOREIGN KEY (ActorID) REFERENCES Actor(ActorID) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS ProgramaActor (
    ProgramaID INT NOT NULL,
    ActorID INT NOT NULL,
    TipoActuacion ENUM('Protagonista', 'Secundario') NOT NULL,
    PRIMARY KEY (ProgramaID, ActorID),
    FOREIGN KEY (ProgramaID) REFERENCES ProgramaTV(ProgramaID) ON DELETE CASCADE,
    FOREIGN KEY (ActorID) REFERENCES Actor(ActorID) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS PeliculaDirector (
    PeliculaID INT NOT NULL,
    DirectorID INT NOT NULL,
    PRIMARY KEY (PeliculaID, DirectorID),
    FOREIGN KEY (PeliculaID) REFERENCES Pelicula(PeliculaID) ON DELETE CASCADE,
    FOREIGN KEY (DirectorID) REFERENCES Director(DirectorID) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS ProgramaDirector (
    ProgramaID INT NOT NULL,
    DirectorID INT NOT NULL,
    PRIMARY KEY (ProgramaID, DirectorID),
    FOREIGN KEY (ProgramaID) REFERENCES ProgramaTV(ProgramaID) ON DELETE CASCADE,
    FOREIGN KEY (DirectorID) REFERENCES Director(DirectorID) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS PeliculaSubtitulo (
    PeliculaID INT NOT NULL,
    Idioma VARCHAR(50) NOT NULL,
    PRIMARY KEY (PeliculaID, Idioma),
    FOREIGN KEY (PeliculaID) REFERENCES Pelicula(PeliculaID) ON DELETE CASCADE
);

-- ===== REVIEWS =====
CREATE TABLE IF NOT EXISTS Review (
    ReviewID INT AUTO_INCREMENT PRIMARY KEY,
    ClienteID INT NOT NULL,
    PeliculaID INT NULL,
    ProgramaID INT NULL,
    Titulo VARCHAR(200) NOT NULL,
    Descripcion TEXT,
    Calificacion INT NOT NULL CHECK (Calificacion BETWEEN 1 AND 5),
    Fecha DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (ClienteID) REFERENCES Cliente(ClienteID) ON DELETE CASCADE,
    FOREIGN KEY (PeliculaID) REFERENCES Pelicula(PeliculaID) ON DELETE CASCADE,
    FOREIGN KEY (ProgramaID) REFERENCES ProgramaTV(ProgramaID) ON DELETE CASCADE,
    CHECK (
      (PeliculaID IS NOT NULL AND ProgramaID IS NULL) OR
      (PeliculaID IS NULL AND ProgramaID IS NOT NULL)
    )
);

-- ============================================
-- INSERCIÓN DE DATOS DE EJEMPLO
-- ============================================

-- Insertar datos básicos (tablas de referencia)
INSERT INTO Genero (NombreGenero) VALUES 
    ('Drama'), ('Suspenso'), ('Comedia'), ('Acción'), ('Romance'), 
    ('Terror'), ('Ciencia Ficción'), ('Documental'), ('Aventura'), ('Musical');

INSERT INTO Productora (NombreProductora) VALUES 
    ('Warner Bros'), ('Pol-ka'), ('Netflix Originals'), ('HBO'), ('Disney'), ('Universal Pictures');

INSERT INTO CadenaTV (NombreCadena) VALUES 
    ('FOX'), ('NBC'), ('CN'), ('HBO'), ('Netflix'), ('Amazon Prime');

INSERT INTO Rol (NombreRol) VALUES 
    ('admin de usuarios clientes'),
    ('admin de usuarios empleados'), 
    ('admin de carga de productos');

-- Insertar personas
INSERT INTO Actor (Nombre, Apellido, FechaDeNacimiento, Sexo, SitioWebOficial) VALUES 
    ('Leonardo', 'DiCaprio', '1974-11-11', 'Masculino', 'https://leonardodicaprio.com'),
    ('Meryl', 'Streep', '1949-06-22', 'Femenino', 'https://merylstreep.com'),
    ('Robert', 'Downey Jr.', '1965-04-04', 'Masculino', 'https://robertdowneyjr.com'),
    ('Scarlett', 'Johansson', '1984-11-22', 'Femenino', 'https://scarlettjohansson.com'),
    ('Morgan', 'Freeman', '1937-06-01', 'Masculino', 'https://morganfreeman.com'),
    ('Emma', 'Stone', '1988-11-06', 'Femenino', 'https://emmastone.com');

INSERT INTO Director (Nombre, Apellido, FechaDeNacimiento, Sexo, SitioWebOficial) VALUES 
    ('Christopher', 'Nolan', '1970-07-30', 'Masculino', 'https://christophernolan.net'),
    ('Greta', 'Gerwig', '1983-08-04', 'Femenino', 'https://gretagerwig.com'),
    ('Kathryn', 'Bigelow', '1951-11-27', 'Femenino', 'https://kathrynbigelow.com'),
    ('Ava', 'DuVernay', '1972-08-24', 'Femenino', 'https://avaduvernay.com'),
    ('Steven', 'Spielberg', '1946-12-18', 'Masculino', 'https://stevenstpielberg.com');

-- Insertar usuarios del sistema
INSERT INTO Cliente (Nombre, Apellido, Correo_electronico, Contrasena, FechaDeNacimiento, Sexo, NombreDeUsuario, FechaSuscripcion, Telefono, Plan) VALUES 
    ('Juan', 'Pérez', 'juan.perez@email.com', 'mipassword123', '1990-05-15', 'Masculino', 'juanp90', '2025-01-15', '5556464646', 'Premium'),
    ('María', 'García', 'maria.garcia@email.com', 'password456', '1988-12-03', 'Femenino', 'mariag88', '2025-02-20', '1987654321', 'Estandar'),
    ('Carlos', 'López', 'carlos.lopez@email.com', 'carlos789', '1995-08-22', 'Masculino', 'carlosl95', '2025-03-10', '1122334455', 'Basico');

INSERT INTO Empleado (Nombre, Apellido, Correo_electronico, Contrasena) VALUES 
    ('Ana', 'Martinez', 'ana.martinez@showhub.com', 'ana123'),
    ('Luis', 'Rodriguez', 'luis.rodriguez@showhub.com', 'luis456'),
    ('Sofia', 'Gonzalez', 'sofia.gonzalez@showhub.com', 'sofia789'),
    ('Diego', 'Hernandez', 'diego.hernandez@showhub.com', 'diego012'),
    ('Carmen', 'Torres', 'carmen.torres@showhub.com', 'carmen345');

INSERT INTO EmpleadoTelefono (EmpleadoID, Telefono, TipoTelefono) VALUES 
    (1, '1111111111', 'Principal'), (1, '1111111112', 'Secundario'),
    (2, '2222222222', 'Principal'),
    (3, '3333333333', 'Principal'), (3, '3333333334', 'Secundario'), (3, '3333333335', 'Emergencia'),
    (4, '4444444444', 'Principal'), (4, '4444444445', 'Secundario'),
    (5, '5555555555', 'Principal');

INSERT INTO EmpleadoRol (EmpleadoID, RolID) VALUES 
    (1, 1), (2, 2), (3, 3), (3, 1), (4, 1), (5, 2);

-- Insertar contenido
INSERT INTO Pelicula (Titulo, Descripcion, Duracion, FechaLanzamiento, ProductoraID) VALUES 
    ('Inception', 'Un ladrón que roba secretos del subconsciente es dado una oportunidad de redención.', 148, '2010-07-16', 1),
    ('The Iron Man', 'Un industrialista millonario construye un traje de armadura para luchar contra el mal.', 126, '2008-05-02', 6),
    ('La La Land', 'Una historia de amor entre un músico de jazz y una actriz aspirante en Los Ángeles.', 128, '2016-12-09', 5);

INSERT INTO ProgramaTV (Titulo, Descripcion, ProductoraID, CadenaID) VALUES 
    ('Breaking Bad', 'Un profesor de química se convierte en productor de metanfetaminas.', 3, 1),
    ('Stranger Things', 'Un grupo de niños enfrenta fuerzas sobrenaturales en los años 80.', 3, 5),
    ('Game of Thrones', 'Una épica lucha por el Trono de Hierro en un mundo medieval fantástico.', 4, 4);

INSERT INTO Temporada (ProgramaID, NumeroTemporada, AnoTemporada) VALUES 
    (1, 1, 2008), (1, 2, 2009), (1, 3, 2010), -- Breaking Bad
    (2, 1, 2016), (2, 2, 2017), (2, 3, 2019), -- Stranger Things
    (3, 1, 2011), (3, 2, 2012), (3, 3, 2013); -- Game of Thrones

INSERT INTO Episodio (TemporadaID, Titulo, Descripcion, Duracion, FechaLanzamiento, NumeroEpisodio) VALUES 
    (1, 'Pilot', 'Walter White comienza su transformación.', 58, '2008-01-20', 1),
    (1, 'Cat\'s in the Bag...', 'Walter y Jesse lidian con las consecuencias.', 48, '2008-01-27', 2),
    (4, 'The Vanishing of Will Byers', 'Un niño desaparece misteriosamente.', 47, '2016-07-15', 1),
    (7, 'Winter Is Coming', 'Los Stark se ven envueltos en intrigas políticas.', 62, '2011-04-17', 1);

-- Insertar relaciones
INSERT INTO PeliculaGenero (PeliculaID, GeneroID) VALUES 
    (1, 2), (1, 7), -- Inception: Suspenso, Ciencia Ficción
    (2, 4), (2, 7), -- Iron Man: Acción, Ciencia Ficción
    (3, 5), (3, 10); -- La La Land: Romance, Musical

INSERT INTO ProgramaGenero (ProgramaID, GeneroID) VALUES 
    (1, 1), (1, 2), -- Breaking Bad: Drama, Suspenso
    (2, 2), (2, 7), -- Stranger Things: Suspenso, Ciencia Ficción
    (3, 1), (3, 9); -- Game of Thrones: Drama, Aventura

INSERT INTO PeliculaActor (PeliculaID, ActorID, TipoActuacion) VALUES 
    (1, 1, 'Protagonista'), -- Leonardo DiCaprio en Inception
    (2, 3, 'Protagonista'), -- Robert Downey Jr. en Iron Man
    (2, 4, 'Secundario'), -- Scarlett Johansson en Iron Man
    (3, 6, 'Protagonista'), -- Emma Stone en La La Land
    (1, 5, 'Secundario'); -- Morgan Freeman en Inception

INSERT INTO ProgramaActor (ProgramaID, ActorID, TipoActuacion) VALUES 
    (2, 4, 'Protagonista'), -- Scarlett Johansson en Stranger Things
    (3, 2, 'Protagonista'); -- Meryl Streep en Game of Thrones

INSERT INTO PeliculaDirector (PeliculaID, DirectorID) VALUES 
    (1, 1), -- Christopher Nolan dirigió Inception
    (2, 5), -- Steven Spielberg dirigió Iron Man
    (3, 2), -- Greta Gerwig dirigió La La Land
    (3, 3); -- Kathryn Bigelow TAMBIÉN dirigió La La Land

INSERT INTO ProgramaDirector (ProgramaID, DirectorID) VALUES 
    (2, 4), -- Ava DuVernay dirigió Stranger Things
    (3, 3); -- Kathryn Bigelow dirigió Game of Thrones

INSERT INTO PeliculaSubtitulo (PeliculaID, Idioma) VALUES 
    (1, 'Español'), (1, 'Inglés'), (1, 'Italiano'),
    (2, 'Español'), (2, 'Inglés'), (2, 'Francés'),
    (3, 'Español'), (3, 'Inglés');

INSERT INTO Review (ClienteID, PeliculaID, ProgramaID, Titulo, Descripcion, Calificacion, Fecha) VALUES 
    (1, 1, NULL, 'Increíble película', 'Inception es una obra maestra del cine moderno', 5, '2025-02-01'),
    (2, 2, NULL, 'Muy buena', 'Iron Man marca el inicio perfecto del MCU', 4, '2025-02-15'),
    (3, NULL, 1, 'Serie adictiva', 'Breaking Bad es la mejor serie de la historia', 5, '2025-03-01'),
    (1, NULL, 2, 'Nostalgia pura', 'Stranger Things me transporta a los 80s', 4, '2025-03-10'),
    (2, 3, NULL, 'Romántica y musical', 'La La Land es pura magia cinematográfica', 5, '2025-03-15');

-- ============================================
-- CONSULTAS SEGÚN REQUERIMIENTOS
-- ============================================
-- CONSULTAS DE EJEMPLO SEGÚN REQUERIMIENTOS
-- ============================================

-- 1. Listar los datos de los clientes suscritos al plan PREMIUM con una determinada fecha de suscripción
SELECT * FROM Cliente 
WHERE Plan = 'Premium' AND FechaSuscripcion = '2025-01-15';

-- 2. Listar los datos de las películas donde el actor 'Leonardo DiCaprio' fue protagonista
SELECT p.PeliculaID, p.Titulo, p.Descripcion, p.Duracion, p.FechaLanzamiento
FROM Pelicula p
JOIN PeliculaActor pa ON p.PeliculaID = pa.PeliculaID
JOIN Actor a ON pa.ActorID = a.ActorID
WHERE CONCAT(a.Nombre, ' ', a.Apellido) = 'Leonardo DiCaprio' 
AND pa.TipoActuacion = 'Protagonista';

-- 3. Listar los episodios correspondientes a un programa de televisión X y un número de temporada N. 
-- Ordenados por fecha de lanzamiento
SELECT e.EpisodioID, e.Titulo, e.Descripcion, e.Duracion, e.FechaLanzamiento, e.NumeroEpisodio
FROM Episodio e
JOIN Temporada t ON e.TemporadaID = t.TemporadaID
JOIN ProgramaTV ptv ON t.ProgramaID = ptv.ProgramaID
WHERE ptv.Titulo = 'Breaking Bad' AND t.NumeroTemporada = 1
ORDER BY e.FechaLanzamiento;

-- 4. Listar los reviews hechos por un cliente X dentro de un rango de fechas
SELECT r.ReviewID, r.Titulo, r.Descripcion, r.Calificacion, r.Fecha,
       CASE 
         WHEN r.PeliculaID IS NOT NULL THEN CONCAT('Película: ', p.Titulo)
         WHEN r.ProgramaID IS NOT NULL THEN CONCAT('Programa: ', ptv.Titulo)
       END AS Contenido
FROM Review r
JOIN Cliente c ON r.ClienteID = c.ClienteID
LEFT JOIN Pelicula p ON r.PeliculaID = p.PeliculaID
LEFT JOIN ProgramaTV ptv ON r.ProgramaID = ptv.ProgramaID
WHERE c.NombreDeUsuario = 'juanp90' 
AND r.Fecha BETWEEN '2025-02-01' AND '2025-03-31';

-- 5. Dada una película X, calcular su "calificación promedio"
SELECT p.Titulo, ROUND(AVG(r.Calificacion), 2) as CalificacionPromedio, COUNT(r.ReviewID) as TotalReviews
FROM Pelicula p
LEFT JOIN Review r ON p.PeliculaID = r.PeliculaID
WHERE p.Titulo = 'Inception'
GROUP BY p.PeliculaID, p.Titulo;

-- 6. Listar las películas dirigidas por dos o más directoras femeninas
SELECT p.PeliculaID, p.Titulo, COUNT(pd.DirectorID) as NumDirectorasFemeninas,
       GROUP_CONCAT(CONCAT(d.Nombre, ' ', d.Apellido) SEPARATOR ', ') as DirectorasFemeninas
FROM Pelicula p
JOIN PeliculaDirector pd ON p.PeliculaID = pd.PeliculaID
JOIN Director d ON pd.DirectorID = d.DirectorID
WHERE d.Sexo = 'Femenino'
GROUP BY p.PeliculaID, p.Titulo
HAVING COUNT(pd.DirectorID) >= 2;