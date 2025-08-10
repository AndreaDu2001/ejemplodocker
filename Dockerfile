# Usa PHP 8.2 con Apache
FROM php:8.2-apache

# Activar mod_rewrite para permitir reglas .htaccess
RUN a2enmod rewrite

# Copiar archivos del sitio
COPY ./public/ /var/www/html/

# Dar permisos si es necesario (opcional)
RUN chown -R www-data:www-data /var/www/html

# Exponer el puerto 80
EXPOSE 80
