package db

import (
    "encoding/json"

    "arteq.io/thekiss/revealagent/pkg/s3"
)

type HashesDB struct {
    FileHashes map[string]string `json:"fileHashes"`
}

var (
    hashesFileName = "hashes.json"
)

func ReadHashesDB() (*HashesDB, error) {
    content, err := s3.Download(bucketName, hashesFileName)
    if err != nil {
        return nil, err
    }
    var dbObj HashesDB
    err = json.Unmarshal([]byte(content), &dbObj)
    if err != nil {
        return nil, err
    }
    return &dbObj, nil
}
