package main

import (
    "math/rand"
    "time"

    "k8s.io/klog/v2"

    "arteq.io/thekiss/revealagent/cmd/thekiss/revealagent/cmd"
)

func main() {
    rand.Seed(time.Now().UnixNano())
    klog.InitFlags(nil)
    cmd.Execute()
}
