package s3

import (
    "os"

    "github.com/aws/aws-sdk-go/aws"
    "github.com/aws/aws-sdk-go/aws/credentials"
)

var (
    s3Config *aws.Config
)

func Init() {
    region := os.Getenv("S3_REGION")
    if len(region) == 0 {
        panic("S3_REGION is not set")
    }
    accessKeyId := os.Getenv("S3_ACCESS_KEY_ID")
    if len(accessKeyId) == 0 {
        panic("S3_ACCESS_KEY_ID is not set")
    }
    secretAccessKey := os.Getenv("S3_SECRET_ACCESS_KEY")
    if len(secretAccessKey) == 0 {
        panic("S3_SECRET_ACCESS_KEY is not set")
    }
    s3Config = &aws.Config{
        Region: aws.String(region),
        Credentials:
            credentials.NewStaticCredentials(
                accessKeyId,
                secretAccessKey,
                "",
            ),
    }
}
