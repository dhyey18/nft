import { ScrollArea, ScrollAreaViewport } from "@/components/ui/scroll-area";

interface Props {
  headers: string[];
  rows: string[][];
}

const cellStyle: React.CSSProperties = {
  borderLeft: "solid #edeef1 1pt",
  borderRight: "solid #ffffff 0.75pt",
  borderBottom: "solid #edeef1 1pt",
  borderTop: "solid #000000 2.25pt",
  verticalAlign: "top",
  backgroundColor: "#c8ac64",
  padding: "0pt 5.75pt 0pt 4.65pt",
  overflow: "hidden",
  overflowWrap: "break-word",
  minWidth: 200,
};

const normalCellStyle: React.CSSProperties = {
  borderLeft: "solid #edeef1 1pt",
  borderRight: "solid #ffffff 0.75pt",
  borderBottom: "solid #edeef1 1pt",
  borderTop: "solid #edeef1 1pt",
  verticalAlign: "top",
  padding: "0pt 5.75pt 0pt 4.65pt",
  overflow: "hidden",
  overflowWrap: "break-word",
};

const CookieTable: React.FC<Props> = ({ headers, rows }) => {
  return (
    <ScrollArea type="scroll" className="relative">
      <ScrollAreaViewport type="horizontal">
        <table
          style={{
            border: "none",
            borderCollapse: "collapse",
            overflow: "hidden",
          }}
          // className="not-prose "
        >
          <tbody>
            <tr style={{ height: "14.8pt" }}>
              {headers.map((m, idx) => (
                <td key={idx} style={cellStyle}>
                  <p
                    dir="ltr"
                    style={{
                      lineHeight: 1.2,
                      textAlign: "justify",
                      marginTop: "9pt",
                      marginBottom: "6pt",
                    }}
                  >
                    <span
                      style={{
                        fontSize: "12pt",
                        fontFamily: '"Roboto"',
                        color: "rgb(255, 255, 255)",
                        backgroundColor: "transparent",
                        fontWeight: 700,
                        fontStyle: "normal",
                        fontVariant: "normal",
                        textDecoration: "none",
                        verticalAlign: "baseline",
                        whiteSpace: "pre-wrap",
                      }}
                    >
                      {m}
                    </span>
                  </p>
                </td>
              ))}
            </tr>
            {rows.map((r, rIdx) => (
              <tr key={"row" + rIdx} style={{ height: "0pt" }}>
                {r.map((c, cIdx) => (
                  <td key={"cell" + cIdx} style={normalCellStyle}>
                    <p
                      dir="ltr"
                      style={{
                        lineHeight: 1.2,
                        textAlign: "justify",
                        marginTop: "9pt",
                        marginBottom: "6pt",
                      }}
                    >
                      <span
                        style={{
                          fontSize: "12pt",
                          fontFamily: "Roboto",
                          color: "rgb(255, 255, 255)",
                          backgroundColor: "transparent",
                          fontWeight: 400,
                          fontStyle: "normal",
                          fontVariant: "normal",
                          textDecoration: "none",
                          verticalAlign: "baseline",
                          whiteSpace: "pre-wrap",
                        }}
                      >
                        {c}
                      </span>
                    </p>
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </ScrollAreaViewport>
    </ScrollArea>
  );
};

export default CookieTable;
