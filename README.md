# BasesDeDatos FAMAF

# Para cargar un archivo SQL en MySQL desde la terminal.

```bash
mysql -u root -p"$MYSQL_PASSWORD" "$DATABASE_NAME" < "$SQL_FILE"
```
```bash
mysql -u root -p "world" < "world-data.sql"
```

# Para cargar un archivo MONGODB 
```bash
tar xzvf mflix.tar.gz
mongorestore --host localhost --drop --gzip --db mflix mflix/
```