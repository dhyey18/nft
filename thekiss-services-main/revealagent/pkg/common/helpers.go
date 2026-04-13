package common

import (
    "github.com/gin-gonic/gin"
)

func sendResponse(c *gin.Context, statusCode int, errorMsg string, data interface{}) {
    if len(errorMsg) > 0 || statusCode >= 400 {
        c.JSON(statusCode, gin.H{
            "result": "error",
            "msg": errorMsg,
            "data": data,
        })
    } else {
        c.JSON(statusCode, gin.H{
            "result": "ok",
            "data": data,
        })
    }
}

func Paginate[T any](items []T, page, pageSize int) []T {
    skip := (page - 1) * pageSize
    if skip > len(items) {
        skip = len(items)
    }
    end := skip + pageSize
    if end > len(items) {
        end = len(items)
    }
    return items[skip:end]
}

func Reverse[S ~[]E, E any](s S)  {
    for i, j := 0, len(s)-1; i < j; i, j = i+1, j-1 {
        s[i], s[j] = s[j], s[i]
    }
}
