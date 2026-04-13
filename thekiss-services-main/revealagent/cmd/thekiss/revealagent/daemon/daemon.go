package daemon

import (
    "github.com/spf13/cobra"

    "arteq.io/thekiss/revealagent/pkg/daemon"
)

func NewDaemonCommand() *cobra.Command {

    cmd := &cobra.Command{
        Use:   "daemon",
        Short: "starts the reveal agent daemon",
        Long:  "starts the reveal agent daemon",
        Run: func(cmd *cobra.Command, args []string) {
            daemon.RunDaemon()
        },
    }
    return cmd
}
