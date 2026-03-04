-- Parte I 
-- 1. Crear la base de datos world
CREATE DATABASE IF NOT EXISTS world;
USE world;

CREATE TABLE Continent (
  Name VARCHAR(45) NOT NULL PRIMARY KEY,
  Area BIGINT NOT NULL,
  PercentTotalMass DECIMAL(5,2) NOT NULL,
  MostPopularCity VARCHAR(50)
);

INSERT INTO Continent (Name, Area, PercentTotalMass, MostPopularCity) VALUES
('Africa', 30370000, 20.4, 'Cairo, Egypt'),
('Antarctica', 14000000, 9.2, 'McMurdo Station'),
('Asia', 44579000, 29.5, 'Mumbai, India'),
('Europe', 10180000, 6.8, 'Istanbul, Turkey'),
('North America', 24709000, 16.5, 'Ciudad de México, Mexico'),
('Oceania', 8600000, 5.9, 'Sydney, Australia'),
('South America', 17840000, 12.0, 'São Paulo, Brazil');


-- 2. Crear las tablas segun el diagrama

-- Tabla country
CREATE TABLE IF NOT EXISTS country (
    Code varchar(3) NOT NULL,
    Name varchar(52) NOT NULL DEFAULT '',
    Continent varchar(45) NOT NULL DEFAULT '',
    Region varchar (30) NOT NULL DEFAULT '',
    SurfaceArea DECIMAL(10,2) NOT NULL DEFAULT 0.00,
    IndepYear  SMALLINT DEFAULT NULL,
    Population INT NOT NULL DEFAULT 0,
    LifeExpectancy DECIMAL(3,1) DEFAULT NULL,
    GNP DECIMAL(10,2) DEFAULT NULL,
    GNPOld DECIMAL (10,2) DEFAULT NULL,
    LocalName varchar(45) NOT NULL DEFAULT '',
    GovernmentForm varchar(45) NOT NULL DEFAULT '',
    HeadOfState varchar(60) DEFAULT NULL,
    Capital INT DEFAULT NULL,
    Code2 varchar(2) NOT NULL DEFAULT '',
    PRIMARY KEY (Code),
    foreign key (Continent) references Continent(Name)
);

-- Tabla city
CREATE TABLE IF NOT EXISTS city (
    ID INT AUTO_INCREMENT NOT NULL,
    Name CHAR(35) NOT NULL DEFAULT '',
    CountryCode varchar(3) NOT NULL DEFAULT '',
    District varchar(20) NOT NULL DEFAULT '',
    Population INT NOT NULL DEFAULT 0,
    PRIMARY KEY (ID),
    FOREIGN KEY (CountryCode) REFERENCES country(Code)
);

-- Tabla countrylanguage
CREATE TABLE IF NOT EXISTS countrylanguage (
    CountryCode varchar(3) NOT NULL DEFAULT '',
    Language varchar(30) NOT NULL DEFAULT '',
    IsOfficial ENUM('T','F') NOT NULL DEFAULT 'F',
    Percentage DECIMAL(4,1) NOT NULL DEFAULT 0.0,
    PRIMARY KEY (CountryCode, Language),
    FOREIGN KEY (CountryCode) REFERENCES country(Code)
);

--parte 2
--1
SELECT Name AS CountryName, Region
FROM country
ORDER BY Name;
--2
SELECT Name AS CityName, Population
FROM city
ORDER BY Population DESC
LIMIT 10;

--3
SELECT Name AS CountryName, Region, SurfaceArea, GovernmentForm
FROM country
ORDER BY SurfaceArea ASC
LIMIT 10;

--4
SELECT Name AS CountryName
FROM country
WHERE IndepYear IS NULL
ORDER BY Name;

--5
SELECT Language AS OfficialLanguage, Percentage
FROM countrylanguage
WHERE IsOfficial = 'T'
ORDER BY Language;

-- adicionales
--1
UPDATE countrylanguage SET Percentage = 100.0 WHERE CountryCode = 'AIA' AND Language = 'English';
--2
SELECT c.Name AS CityName FROM city c JOIN country p on p.Code = c.CountryCode where p.Name = 'Argentina' and c.District = 'cordoba'; 



--PRACTICO 3
--1
select ci.Name as CityName,
       co.Name as CountryName,
       co.Region,
       co.GovernmentForm
from city as ci
join country AS co ON ci.CountryCode = co.Code
order by ci.Population desc
limit 10;
--2 paises con menor poblacion y ciudades capitales
select co.name as CountyName,
        co.Population,
        cap.Name as CapitalName
from country as co
left join city as cap on cap.ID = co.Capital
order by co.Population asc
limit 10;
--3 nombre,continente y todos los lenguajes ofi de cada pais
SELECT co.Name AS CountryName,
       co.Continent,
       cl.Language AS OfficialLanguage
FROM country AS co
JOIN countrylanguage AS cl
     ON cl.CountryCode = co.Code
    AND cl.IsOfficial = 'T'
ORDER BY co.Name, cl.Language;

--4 nombre de pais y capital de los 20 mayor superficie del mundo
select co.Name as CountryName,
        co.SurfaceArea,
        cap.Name as CapitalName
from country as co
left join city as cap on cap.ID = co.Capital
order by co.SurfaceArea DESC 
limit 20;

--5 ciudades con idiomas oficciales (por poblacion) y porcentaje de hablantes del idioma
select ci.Name as CityName,
        co.Name as CountryName,
        cl.Language as OficcialLanguage,
        cl.Percentage
from city as ci
join country as co on ci.CountryCode = co.Code
join countrylanguage as cl
    on cl.CountryCode = co.Code
    and cl.IsOfficial = 'T'
order by ci.Population desc, ci.Name, cl.Language;

--6 paises con mayor poblacion y q0 con menos  con al menos 100 habitantes en la misma consulta
(select 'Top 10' as Category, Name, Population
from country
order by Population desc
limit 10)
union ALL
(select 'Menos 10' as Category, Name, Population
from country
where Population >= 100
order by Population asc
limit 10)

--7 paises con ingles y frances
SELECT co.Name AS CountryName
FROM country AS co
JOIN countrylanguage AS cl
     ON cl.CountryCode = co.Code
    AND cl.IsOfficial = 'T'
GROUP BY co.Code, co.Name
HAVING SUM(cl.Language = 'English') > 0
   AND SUM(cl.Language = 'French') > 0;

--8 COMMENTSELECT co.Name AS CountryName
SELECT co.Name AS CountryName
FROM country AS co
WHERE EXISTS (
        SELECT 1
        FROM countrylanguage AS cl
        WHERE cl.CountryCode = co.Code
          AND cl.Language = 'English'
      )
  AND NOT EXISTS (
        SELECT 1
        FROM countrylanguage AS cl
        WHERE cl.CountryCode = co.Code
          AND cl.Language = 'Spanish'
      )
ORDER BY co.Name;

--Ambas consultas traen los mismos registros: el filtro country.Name = 'Argentina' dentro del ON o en el WHERE termina restringiendo la fila resultante a las ciudades cuyo país es Argentina. En un INNER JOIN los predicados del ON y del WHERE actúan de forma equivalente cuando solo afectan a la tabla del lado derecho.

--En la versión con LEFT JOIN y el filtro en el ON, obtendrás todas las ciudades: las de Argentina mostrarán el país; las demás seguirán presentes, pero con las columnas de country en NULL porque el LEFT JOIN conserva la fila del lado izquierdo aunque no haya coincidencia.
--Si usas LEFT JOIN pero filtras country.Name = 'Argentina' en el WHERE, eliminas las filas cuyo país quedó NULL, por lo que solo permanecen las ciudades argentinas; la consulta se comporta como un INNER JOIN.