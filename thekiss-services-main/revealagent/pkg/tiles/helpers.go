package tiles

func getOrdinal(col, row int) int {
    return (row - 1) * 100 + col;
}
