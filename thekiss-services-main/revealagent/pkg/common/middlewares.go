package common

import (
    "time"

    "go.uber.org/zap"

    "github.com/gin-gonic/gin"
    "github.com/google/uuid"
)

func DelayMiddleware(delayMs uint) gin.HandlerFunc {
    return func(c *gin.Context) {
        time.Sleep(time.Duration(delayMs) * time.Millisecond)
        c.Next()
    }
}

func RequestIdAttacherMiddleware() gin.HandlerFunc {
    return func(c *gin.Context) {
        present := true
        var requestId string
        requestId = c.GetHeader("x-request-id")
        if len(requestId) == 0 {
            requestId, present = c.GetQuery("request-id")
            if !present {
                requestId = uuid.New().String()
            }
            c.Request.Header.Add("x-request-id", requestId)
        }
        if present {
            L.Debug(
                "request id is present",
                F(c)...
            )
        } else {
            L.Debug(
                "request id is attached",
                F(c)...
            )
        }
        c.Next()
    }
}

func GinLoggerMiddleware() gin.HandlerFunc {
    return func(c *gin.Context) {
        start := time.Now()
        path := c.Request.URL.Path
        raw := c.Request.URL.RawQuery

        c.Next()

        params := gin.LogFormatterParams{}

        params.TimeStamp = time.Now()
        params.Latency = params.TimeStamp.Sub(start)
        params.ClientIP = c.ClientIP()
        params.Method = c.Request.Method
        params.StatusCode = c.Writer.Status()
        params.ErrorMessage = c.Errors.ByType(gin.ErrorTypePrivate).String()
        params.BodySize = c.Writer.Size()
        if raw != "" {
            path = path + "?" + raw
        }
        params.Path = path

        L.Info("round-trip-http", F(
            c,
            zap.String("project", "thekiss"),
            zap.String("component", "revealagent"),
            zap.String("sub_component", "gin"),
            zap.String("request_id", c.GetHeader("x-request-id")),
            zap.String("client_id", params.ClientIP),
            zap.String("method", params.Method),
            zap.Int("status_code", params.StatusCode),
            zap.Int("body_size", params.BodySize),
            zap.String("path", params.Path),
            zap.Duration("latency", params.Latency),
            zap.Int64("latency_us", params.Latency.Microseconds()),
        )...)
    }
}
