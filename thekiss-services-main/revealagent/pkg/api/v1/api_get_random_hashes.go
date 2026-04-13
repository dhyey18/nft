package apiv1

import (
    "fmt"
    "strconv"

    "github.com/gin-gonic/gin"

    "arteq.io/thekiss/revealagent/pkg/common"
    "arteq.io/thekiss/revealagent/pkg/db"
    "arteq.io/thekiss/revealagent/pkg/tiles"
)

type tokenOrdinal struct {
    TokenId    int    `json:"token_id"`
    Ordinal    int    `json:"ordinal"`
    Hash       string `json:"hash"`
    Iterations int    `json:"iterations"`
}

type getRandomTokenOrdinalsResponse struct {
    TokenOrdinals []*tokenOrdinal `json:"token_ordinals"`
}

func getRandomTokenOrdinals(c *gin.Context) {
    countStr := c.Param("count");
    count, err := strconv.Atoi(countStr)
    if err != nil {
        common.L.Error(err.Error(), common.F(c)...)
        c.JSON(400, err.Error())
        return
    }
    theKissDB, err := db.ReadTheKissDB()
    if err != nil {
        common.L.Error(err.Error(), common.F(c)...)
        c.JSON(500, err.Error())
        return
    }
    hashesDB, err := db.ReadHashesDB()
    if err != nil {
        common.L.Error(err.Error(), common.F(c)...)
        c.JSON(500, err.Error())
        return
    }
    resp := &getRandomTokenOrdinalsResponse{
        TokenOrdinals: []*tokenOrdinal{},
    }
    i := 1
    for i <= count {
        tokenId := theKissDB.TokenCounter + i
        ordinal, iters, err := tiles.GetRandomTokenOrdinal(c, theKissDB, tokenId)
        if err != nil {
            common.L.Error(err.Error(), common.F(c)...)
            c.JSON(500, err.Error())
            return
        }
        i += 1
        hash, exists := hashesDB.FileHashes[
            fmt.Sprintf("/metadata/metadata-%05d.json", ordinal),
        ]
        if !exists {
            errMsg := fmt.Sprintf("hash not found for ordinal: %d", ordinal)
            common.L.Error(errMsg, common.F(c)...)
            c.JSON(500, errMsg)
            return
        }
        resp.TokenOrdinals = append(resp.TokenOrdinals, &tokenOrdinal {
            TokenId: tokenId,
            Ordinal: ordinal,
            Hash: hash,
            Iterations: iters,
        })
    }

    c.JSON(200, resp)
}
