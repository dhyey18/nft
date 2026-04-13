package tiles

import (
    "crypto/rand"
    "errors"
    "fmt"
    "math/big"

    "github.com/gin-gonic/gin"

    "arteq.io/thekiss/revealagent/pkg/common"
    "arteq.io/thekiss/revealagent/pkg/db"
)

func GetRandomTokenOrdinal(c *gin.Context, db *db.TheKissDB, tokenId int) (int, int, error) {
    _, exists := db.TokensMap[tokenId]
    if exists {
        errMsg := fmt.Sprintf("token id is already assigned: %d", tokenId)
        common.L.Warn(errMsg, common.F(c)...)
        return -1, -1, errors.New(errMsg)
    }
    iters := 0
    newOrdinal := -1
    for {
        iters += 1
        if iters > 100000 {
            errMsg := "could not find a free ordinal"
            common.L.Warn(errMsg, common.F(c)...)
            return -1, -1, errors.New(errMsg)
        }
        newBigIntOrdinal, err := rand.Int(rand.Reader, big.NewInt(10000))
        if err != nil {
            return -1, -1, err
        }
        newOrdinal = int(newBigIntOrdinal.Add(newBigIntOrdinal, big.NewInt(1)).Int64())
        _, exists = db.OrdsMap[newOrdinal]
        if exists {
            common.L.Warn(fmt.Sprintf("caught one of used ordinals: %d", newOrdinal), common.F(c)...)
            continue
        }
        break
    }
    common.L.Info(
        fmt.Sprintf(
            "new random ordinal %d is generated for token ID %d after %d iterations",
            newOrdinal, tokenId, iters,
        ),
        common.F(c)...,
    )
    return newOrdinal, iters, nil
}
