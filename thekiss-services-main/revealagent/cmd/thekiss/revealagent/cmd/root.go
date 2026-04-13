package cmd

import(
    "os"
    "github.com/spf13/cobra"

    "arteq.io/thekiss/revealagent/cmd/thekiss/revealagent/daemon"
)

func NewRootCommand() *cobra.Command {

    cmd := &cobra.Command{
        Use: "thekiss-revealagent SUBCOMMAND",
        Short: "starts the reveal agent",
        Long: "starts the reveal agent",
    }
    cmd.ResetFlags()
    cmd.AddCommand(daemon.NewDaemonCommand())
    return cmd
}

func Execute() {
    if err := NewRootCommand().Execute(); err != nil {
        os.Exit(1)
    }
}
