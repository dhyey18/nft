package daemon

import (
    "time"

    "github.com/gin-contrib/cors"
    "github.com/gin-gonic/gin"

    "arteq.io/thekiss/revealagent/pkg/api/v1"
    "arteq.io/thekiss/revealagent/pkg/common"
    "arteq.io/thekiss/revealagent/pkg/s3"
)

func RunDaemon() {

    common.InitLogger()
    s3.Init()

    r := gin.Default()

    r.Use(cors.New(cors.Config{
        AllowOrigins: []string{"*"},
        AllowMethods: []string{"GET", "POST", "PUT", "DELETE"},
        AllowHeaders: []string{"Origin"},
        ExposeHeaders: []string{"Content-Length"},
        AllowCredentials: true,
        MaxAge: 12 * time.Hour,
    }))

    r.Use(common.RequestIdAttacherMiddleware())
    r.Use(common.GinLoggerMiddleware())
    r.Use(gin.Recovery())

    apiv1.Init(r)

    r.Run("127.0.0.1:9000")
}
