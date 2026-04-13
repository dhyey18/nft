package db

import (
    "encoding/json"

    "arteq.io/thekiss/revealagent/pkg/s3"
)

type TheKissDB struct {
    TokenCounter int         `json:"tokenCounter"`
    TokensMap    map[int]int `json:"tokensMap"`
    OrdsMap      map[int]int `json:"ordsMap"`
    Initialized  bool        `json:"initialized"`
}

var (
    theKissFileName = "thekiss.json"
)

func ReadTheKissDB() (*TheKissDB, error) {
    content, err := s3.Download(bucketName, theKissFileName)
    if err != nil {
        return nil, err
    }
    var dbObj TheKissDB
    err = json.Unmarshal([]byte(content), &dbObj)
    if err != nil {
        return nil, err
    }
    return &dbObj, nil
}

func SaveTheKissDB(db *TheKissDB) error {
    content, err := json.Marshal(db)
    if err != nil {
        return err
    }
    return s3.Upload(bucketName, theKissFileName, content)
}
