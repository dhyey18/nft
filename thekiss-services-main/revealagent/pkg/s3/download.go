package s3

import (
    "github.com/aws/aws-sdk-go/aws"
    "github.com/aws/aws-sdk-go/service/s3"
    "github.com/aws/aws-sdk-go/service/s3/s3manager"
    "github.com/aws/aws-sdk-go/aws/session"
)

func Download(bucketName, fileName string) (string, error) {
    downloader := s3manager.NewDownloader(session.New(s3Config))
    buff := &aws.WriteAtBuffer{}
    _, err := downloader.Download(buff,
        &s3.GetObjectInput{
            Bucket: aws.String(bucketName),
            Key:    aws.String(fileName),
        },
    )
    if err != nil {
        return "", err
    }
    return string(buff.Bytes()), nil
}
