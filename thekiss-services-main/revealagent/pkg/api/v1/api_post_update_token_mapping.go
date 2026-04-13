package apiv1

import (
    "fmt"

    "github.com/gin-gonic/gin"

    "arteq.io/thekiss/revealagent/pkg/common"
    "arteq.io/thekiss/revealagent/pkg/db"
)

type postUpdateTokenMappingRequest struct {
    TokenOrdinals map[int]int `json:"token_ordinals"`
}

func postUpdateTokenMapping(c *gin.Context) {
    var body postUpdateTokenMappingRequest
    if err := c.BindJSON(&body); err != nil {
        common.L.Warn(err.Error(), common.F(c)...)
        common.L.Warn("bad request body", common.F(c)...)
        c.JSON(400, "")
        return
    }
    count := len(body.TokenOrdinals)
    if count == 0 {
        errMsg := "body map is empty"
        common.L.Error(errMsg, common.F(c)...)
        c.JSON(400, errMsg)
        return
    }
    theKissDB, err := db.ReadTheKissDB()
    if err != nil {
        common.L.Error(err.Error(), common.F(c)...)
        c.JSON(500, err.Error())
        return
    }
    i := 1
    for i <= count {
        theKissDB.TokenCounter += 1
        tokenId := theKissDB.TokenCounter
        ordinal, exists := body.TokenOrdinals[tokenId]
        if !exists {
            errMsg := fmt.Sprintf("body does not provide an ordinal for token ID %d", tokenId)
            common.L.Error(errMsg, common.F(c)...)
            c.JSON(400, errMsg)
            return
        }
        _, exists = theKissDB.TokensMap[tokenId]
        if exists {
            errMsg := fmt.Sprintf("an entry exists for token ID %d in the db", tokenId)
            common.L.Error(errMsg, common.F(c)...)
            c.JSON(400, errMsg)
            return
        }
        _, exists = theKissDB.OrdsMap[ordinal]
        if exists {
            errMsg := fmt.Sprintf("an entry exists for ordinal %d in the db", ordinal)
            common.L.Error(errMsg, common.F(c)...)
            c.JSON(400, errMsg)
            return
        }
        theKissDB.TokensMap[tokenId] = ordinal
        theKissDB.OrdsMap[ordinal] = tokenId
        i += 1
    }
    err = db.SaveTheKissDB(theKissDB)
    if err != nil {
        common.L.Error(err.Error(), common.F(c)...)
        c.JSON(500, err.Error())
        return
    }
    c.JSON(200, 0)
}
