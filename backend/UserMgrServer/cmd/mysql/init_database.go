package main

import (
	"database/sql"
	"fmt"
	"log"
	"strconv"
	"time"

	_ "github.com/go-sql-driver/mysql"

	"UserMgrServer/internal/config"
)

func main() {
	cfg, err := config.LoadConfig("configs/configs.yaml")
	if err != nil {
		log.Fatal("config文件读取错误", err)
	}

	//建立数据库 CREATE DATABASE
	dsn := cfg.MySQL.User + ":" + cfg.MySQL.Password + "@tcp(" + cfg.MySQL.Host + ":" +
		strconv.Itoa(cfg.MySQL.Port) + ")/"

	db, err := sql.Open("mysql", dsn)
	if err != nil {
		log.Fatal(err)
	}

	//连接池的设置
	db.SetMaxOpenConns(20)
	db.SetMaxIdleConns(10)
	db.SetConnMaxLifetime(time.Hour)
	db.SetConnMaxIdleTime(10 * time.Minute)

	if err := db.Ping(); err != nil {
		db.Close()
		log.Fatal("MySQl无法连接", err)
	}

	query := fmt.Sprintf(
		"CREATE DATABASE IF NOT EXISTS `%s` "+
			"CHARACTER SET utf8mb4 "+
			"COLLATE utf8mb4_unicode_ci",
		cfg.MySQL.TableName,
	)

	if _, err = db.Exec(query); err != nil {
		log.Fatal("MySQL数据库创建失败", err)
	}
	db.Close()

	//建立User表 CREATE TABLE
	dsn += cfg.MySQL.TableName + "?parseTime=True&loc=Local"
	db, err = sql.Open("mysql", dsn)
	if err != nil {
		log.Fatal(err)
	}
	query = `
	CREATE TABLE IF NOT EXISTS users (
	    uid BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
	    role TINYINT UNSIGNED NOT NULL DEFAULT 3,
	    phone VARCHAR(20) NOT NULL,
	    password_hash VARCHAR(255) NOT NULL,
	    nickname VARCHAR(20) NOT NULL DEFAULT '用户',
	    avatar VARCHAR(512) NOT NULL DEFAULT '/static/default-avatar.png',
	    email VARCHAR(255) DEFAULT NULL,
	    status TINYINT UNSIGNED NOT NULL DEFAULT 0,
	    created_at DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
	    updated_at DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3)
	        ON UPDATE CURRENT_TIMESTAMP(3),
	    deleted_at DATETIME(3) DEFAULT NULL,

	    PRIMARY KEY (uid),
	    UNIQUE KEY uk_phone (phone),
	    KEY idx_role (role),
	    KEY idx_status (status)

	) ENGINE=InnoDB
	  DEFAULT CHARSET=utf8mb4
	  COLLATE=utf8mb4_unicode_ci;
	`
	if _, err = db.Exec(query); err != nil {
		log.Fatal("User Table创建失败", err)
	}
	db.Close()
	fmt.Println("数据库初始化完成")
}
