package apiv1

import (
    "github.com/gin-gonic/gin"

    "arteq.io/thekiss/revealagent/pkg/common"
)

const (
    ApiV1UriPrefix = "/thekiss/revealagent/api/v1"
)

func Init(r *gin.Engine) {

    r.GET(
        ApiV1UriPrefix + "/health",
        func (c *gin.Context) {
            common.L.Debug("health ok", common.F(c)...)
            c.JSON(200, "ok")
        },
    )

    r.GET(ApiV1UriPrefix + "/last-revealed-token-id", getLastRevealedTokenId)
    r.GET(ApiV1UriPrefix + "/random-token-ordinals/:count", getRandomTokenOrdinals)
    r.POST(ApiV1UriPrefix + "/update-token-mapping", postUpdateTokenMapping)
}
