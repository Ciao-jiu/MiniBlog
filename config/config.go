package config

import "os"

// Env returns an environment variable or a local-development fallback.
func Env(key, fallback string) string {
	if value := os.Getenv(key); value != "" {
		return value
	}
	return fallback
}

func MustEnv(key string) string {
	value := os.Getenv(key)
	if value == "" {
		panic("缺少必需的环境变量：" + key)
	}
	return value
}
