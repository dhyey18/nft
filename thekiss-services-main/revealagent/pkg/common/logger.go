package common

import (
    "os"

    "go.uber.org/zap"
    "go.uber.org/zap/zapcore"

    "github.com/gin-gonic/gin"
)

var (
    versionBranch string
    versionHash string
    L *zap.Logger
)

func InitLogger() {
    versionBranch = os.Getenv("VERSION_BRANCH")
    versionHash = os.Getenv("VERSION_HASH")
    mode := os.Getenv("MODE")
    var config zap.Config
    if (mode == "production") {
        config = zap.NewProductionConfig()
    } else {
        config = zap.NewDevelopmentConfig()
        config.EncoderConfig.EncodeLevel = zapcore.CapitalColorLevelEncoder
    }
    var err error
    L, err = config.Build(
        zap.AddStacktrace(zap.ErrorLevel),
    )
    if err != nil {
        panic(err)
    }
    // TODO(kam): set level from env vars
}

func F(c *gin.Context, fields ...zap.Field) []zap.Field {
    fields = append(fields, zap.String("project", "thekiss"))
    fields = append(fields, zap.String("component", "revealagent"))
    fields = append(fields, zap.String("version_branch", versionBranch))
    fields = append(fields, zap.String("version_hash", versionHash))
    if c != nil {
        requestId := c.GetHeader("x-request-id")
        if len(requestId) > 0 {
            fields = append(fields, zap.String("request_id", requestId))
        }
    }
    return fields
}
