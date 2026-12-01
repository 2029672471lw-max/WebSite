package mysql

import (
	"context"
	"database/sql"
	"strconv"
	"time"

	_ "github.com/go-sql-driver/mysql"

	"UserMgrServer/internal/config"
)

type UserInfo struct {
	Uid           int64
	Role          string
	Phone         string
	Password_hash string
	UserName      string
	Status        int
}

func NewDB() (*sql.DB, error) {
	dsn := config.Cfg.MySQL.User + ":" + config.Cfg.MySQL.Password + "@tcp(" + config.Cfg.MySQL.Host + ":" +
		strconv.Itoa(config.Cfg.MySQL.Port) + ")/" + config.Cfg.MySQL.TableName + "?parseTime=True&loc=Local"

	db, err := sql.Open("mysql", dsn)
	if err != nil {
		return nil, err
	}
	//连接池的设置
	db.SetMaxOpenConns(20)
	db.SetMaxIdleConns(10)
	db.SetConnMaxLifetime(time.Hour)
	db.SetConnMaxIdleTime(10 * time.Minute)

	if err := db.Ping(); err != nil {
		db.Close()
		return nil, err
	}

	return db, nil
}

func GetInfoByPhone(ctx context.Context, db *sql.DB, phone string) (*UserInfo, error) {
	query := `
		SELECT phone,password_hash,status
		FROM users
		WHERE phone =?
	`
	user := &UserInfo{}
	err := db.QueryRowContext(ctx, query, phone).Scan(
		&user.Phone,
		&user.Password_hash,
		&user.Status,
	)
	if err != nil {
		return nil, err
	}

	return user, nil
}
