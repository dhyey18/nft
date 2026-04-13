package apiv1

import (
    "github.com/gin-gonic/gin"

    "arteq.io/thekiss/revealagent/pkg/common"
    "arteq.io/thekiss/revealagent/pkg/db"
)

type getLastRevealedTokenIdResponse struct {
    LastRevealedTokenId int `json:"last_revealed_token_id"`
}

func getLastRevealedTokenId(c *gin.Context) {
    theKissDB, err := db.ReadTheKissDB()
    if err != nil {
        common.L.Error(err.Error(), common.F(c)...)
        c.JSON(500, err.Error())
        return
    }
    c.JSON(200, &getLastRevealedTokenIdResponse{
        LastRevealedTokenId: theKissDB.TokenCounter,
    })
}
