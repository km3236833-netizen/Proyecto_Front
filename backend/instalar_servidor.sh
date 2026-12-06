#!/bin/bash
# =========================================================
# Script de Instalación Completa para Servidor (Droplet)
# LAMP + SQLite + Composer + SSH + VS Code Server
# Compatible con: Debian 11/12/13 y Ubuntu 22.04/24.04
# Ejecutar como root: sudo bash instalar_servidor.sh
# =========================================================

set -e

# --- Colores para la salida ---
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
CYAN='\033[0;36m'
NC='\033[0m'

print_step() {
    echo -e "\n${CYAN}[PASO]${NC} $1"
    echo "---------------------------------------------------"
}

print_ok() {
    echo -e "${GREEN}[OK]${NC} $1"
}

print_warn() {
    echo -e "${YELLOW}[AVISO]${NC} $1"
}

print_error() {
    echo -e "${RED}[ERROR]${NC} $1"
}

# --- Verificar que se ejecuta como root ---
if [ "$EUID" -ne 0 ]; then
    print_error "Este script debe ejecutarse como root."
    echo "Usa: sudo bash instalar_servidor.sh"
    exit 1
fi

echo ""
echo "========================================================="
echo "  INSTALADOR DE SERVIDOR COMPLETO"
echo "  PHP 8.3 + Apache + MariaDB + SQLite + Composer + SSH"
echo "  + Visual Studio Code Server"
echo "========================================================="
echo ""

# =========================================================
# 1. ACTUALIZAR EL SISTEMA
# =========================================================
print_step "Actualizando el sistema operativo..."
apt-get update -y
apt-get upgrade -y
print_ok "Sistema actualizado."

# =========================================================
# 2. INSTALAR HERRAMIENTAS BÁSICAS
# =========================================================
print_step "Instalando herramientas básicas..."
apt-get install -y \
    curl \
    wget \
    git \
    unzip \
    zip \
    nano \
    htop \
    ufw \
    apt-transport-https \
    lsb-release \
    ca-certificates \
    gnupg
print_ok "Herramientas básicas instaladas."

# =========================================================
# 3. INSTALAR PHP 8.3 (Repositorio Ondrej Surý)
# =========================================================
print_step "Configurando repositorio de PHP 8.3..."

# Detectar si es Debian o Ubuntu
DISTRO=$(lsb_release -is 2>/dev/null || echo "Debian")

if [ "$DISTRO" = "Ubuntu" ]; then
    add-apt-repository -y ppa:ondrej/php
else
    # Debian
    wget -qO /etc/apt/trusted.gpg.d/php.gpg https://packages.sury.org/php/apt.gpg
    echo "deb https://packages.sury.org/php/ $(lsb_release -sc) main" > /etc/apt/sources.list.d/php.list
fi

apt-get update -y

print_step "Instalando PHP 8.3 y extensiones..."
apt-get install -y \
    php8.3 \
    php8.3-cli \
    php8.3-common \
    php8.3-fpm \
    php8.3-mbstring \
    php8.3-xml \
    php8.3-curl \
    php8.3-zip \
    php8.3-bcmath \
    php8.3-intl \
    php8.3-sqlite3 \
    php8.3-mysql \
    php8.3-gd \
    php8.3-tokenizer \
    php8.3-readline \
    libapache2-mod-php8.3

print_ok "PHP 8.3 instalado con todas las extensiones."

# =========================================================
# 4. INSTALAR APACHE (Servidor Web)
# =========================================================
print_step "Instalando y configurando Apache..."
apt-get install -y apache2

# Habilitar módulos necesarios para Laravel
a2enmod rewrite
a2enmod headers
a2enmod ssl

# Configurar Apache para que use PHP 8.3
a2enmod php8.3

systemctl enable apache2
systemctl restart apache2
print_ok "Apache instalado y configurado."

# =========================================================
# 5. INSTALAR MARIADB (Motor de Base de Datos)
# =========================================================
print_step "Instalando MariaDB..."
apt-get install -y mariadb-server mariadb-client

systemctl enable mariadb
systemctl start mariadb
print_ok "MariaDB instalada."

print_warn "Para asegurar MariaDB, ejecuta después: mysql_secure_installation"

# =========================================================
# 6. INSTALAR SQLITE
# =========================================================
print_step "Instalando SQLite..."
apt-get install -y sqlite3 libsqlite3-dev
print_ok "SQLite instalado."

# =========================================================
# 7. INSTALAR COMPOSER
# =========================================================
print_step "Instalando Composer globalmente..."

EXPECTED_CHECKSUM="$(php -r 'copy("https://composer.github.io/installer.sig", "php://stdout");')"
php -r "copy('https://getcomposer.org/installer', 'composer-setup.php');"
ACTUAL_CHECKSUM="$(php -r "echo hash_file('sha384', 'composer-setup.php');")"

if [ "$EXPECTED_CHECKSUM" != "$ACTUAL_CHECKSUM" ]; then
    print_warn "Checksum de Composer no coincide. Instalando de forma directa..."
    curl -sS https://getcomposer.org/installer | php
else
    php composer-setup.php
fi

rm -f composer-setup.php
mv composer.phar /usr/local/bin/composer
chmod +x /usr/local/bin/composer
print_ok "Composer instalado: $(composer --version 2>/dev/null)"

# =========================================================
# 8. CONFIGURAR SSH
# =========================================================
print_step "Configurando servidor SSH..."
apt-get install -y openssh-server

# Habilitar y arrancar SSH
systemctl enable ssh
systemctl start ssh

# Configuración básica de seguridad SSH
SSH_CONFIG="/etc/ssh/sshd_config"

# Hacer un respaldo del archivo original
cp "$SSH_CONFIG" "${SSH_CONFIG}.bak"

# Configurar opciones de seguridad
sed -i 's/#PermitRootLogin.*/PermitRootLogin yes/' "$SSH_CONFIG"
sed -i 's/#PubkeyAuthentication.*/PubkeyAuthentication yes/' "$SSH_CONFIG"
sed -i 's/#PasswordAuthentication.*/PasswordAuthentication yes/' "$SSH_CONFIG"

# Reiniciar SSH con la nueva configuración
systemctl restart ssh
print_ok "SSH configurado y activo."
print_warn "Recuerda configurar llaves SSH y deshabilitar PasswordAuthentication después."

# =========================================================
# 9. INSTALAR VS CODE SERVER (code-server)
# =========================================================
print_step "Instalando Visual Studio Code Server (code-server)..."

# Instalar code-server usando el script oficial
curl -fsSL https://code-server.dev/install.sh | sh

# Configurar code-server para que escuche en todas las interfaces
mkdir -p ~/.config/code-server

cat > ~/.config/code-server/config.yaml <<EOF
bind-addr: 0.0.0.0:8080
auth: password
password: cambia-esta-password
cert: false
EOF

# Habilitar code-server como servicio
systemctl enable --now code-server@root
print_ok "VS Code Server instalado."
print_warn "Accede desde tu navegador: http://TU_IP:8080"
print_warn "Password por defecto: cambia-esta-password (¡Cámbiala en ~/.config/code-server/config.yaml!)"

# =========================================================
# 10. CONFIGURAR FIREWALL (UFW)
# =========================================================
print_step "Configurando Firewall (UFW)..."

ufw allow 22/tcp      # SSH
ufw allow 80/tcp      # HTTP (Apache)
ufw allow 443/tcp     # HTTPS (Apache SSL)
ufw allow 8080/tcp    # VS Code Server
ufw allow 8000/tcp    # Laravel artisan serve

# Habilitar firewall sin preguntar
echo "y" | ufw enable
print_ok "Firewall configurado y activo."

# =========================================================
# 11. CONFIGURAR PERMISOS PARA LARAVEL
# =========================================================
print_step "Preparando directorios para proyectos Laravel..."

# Asegurar que www-data sea dueño de /var/www/html
chown -R www-data:www-data /var/www/html
chmod -R 775 /var/www/html

# Agregar el usuario actual al grupo www-data
usermod -aG www-data root
print_ok "Permisos configurados."

# =========================================================
# RESUMEN FINAL
# =========================================================
echo ""
echo "========================================================="
echo -e "${GREEN}  ¡INSTALACIÓN COMPLETADA EXITOSAMENTE!${NC}"
echo "========================================================="
echo ""
echo "  Servicios instalados:"
echo "  ✔ PHP $(php -v 2>/dev/null | head -1 | awk '{print $2}')"
echo "  ✔ Apache $(apache2 -v 2>/dev/null | head -1 | awk '{print $3}')"
echo "  ✔ MariaDB $(mariadb --version 2>/dev/null | awk '{print $5}' | tr -d ',')"
echo "  ✔ SQLite $(sqlite3 --version 2>/dev/null | awk '{print $1}')"
echo "  ✔ Composer $(composer --version 2>/dev/null | awk '{print $3}')"
echo "  ✔ SSH activo en puerto 22"
echo "  ✔ VS Code Server en http://TU_IP:8080"
echo ""
echo "  Puertos abiertos en el firewall:"
echo "    22   -> SSH"
echo "    80   -> Apache HTTP"
echo "    443  -> Apache HTTPS"
echo "    8080 -> VS Code Server"
echo "    8000 -> Laravel (artisan serve)"
echo ""
echo "========================================================="
echo "  SIGUIENTES PASOS:"
echo "  1. Cambia la password de VS Code Server:"
echo "     nano ~/.config/code-server/config.yaml"
echo "  2. Asegura MariaDB:"
echo "     mysql_secure_installation"
echo "  3. Clona tu proyecto en /var/www/html/"
echo "  4. Ejecuta: composer install"
echo "  5. Configura tu .env y ejecuta: php artisan migrate"
echo "  6. Ajusta permisos:"
echo "     chown -R www-data:www-data storage bootstrap/cache"
echo "========================================================="
