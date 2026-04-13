package s3

import (
    "bytes"

    "github.com/aws/aws-sdk-go/aws"
    "github.com/aws/aws-sdk-go/service/s3/s3manager"
    "github.com/aws/aws-sdk-go/aws/session"
)

func Upload(bucketName, fileName string, data []byte) error {
    uploader := s3manager.NewUploader(session.New(s3Config))
    _, err := uploader.Upload(&s3manager.UploadInput{
            Body:   bytes.NewReader(data),
            Bucket: aws.String(bucketName),
            Key:    aws.String(fileName),
        },
    )
    if err != nil {
        return err
    }
    return nil
}
