import { Children, cloneElement, isValidElement, type ReactNode } from "react";

// České sázecí zvyklosti: jednopísmenná předložka nebo spojka nesmí viset na konci řádku,
// číslo se nedělí od toho, co počítá, a den od měsíce.
const N = "\u00a0";
const MESICE = "ledna|února|března|dubna|května|června|července|srpna|září|října|listopadu|prosince";
const POCITANE = "lékáren|lednic|jídel|zemí|zemích|trhů|trzích|let|lidí|měsíce|měsíců|minut|minuty|hodin|procent|poboček|prodejen|%|m|km";

export function cz(text: string): string {
  const predlozky = /(^|[\s(„\u00a0])([KkSsVvZzOoUuAaIi]) (?=\S|$)/g;
  return text
    .replace(/(\d)–(?=\d)/g, "$1\u2060–\u2060")
    .replace(predlozky, `$1$2${N}`)
    .replace(predlozky, `$1$2${N}`)
    .replace(/(\d) (?=\d{3}(?!\d))/g, `$1${N}`)
    .replace(new RegExp(`(\\d\\.) (?=${MESICE})`, "g"), `$1${N}`)
    .replace(new RegExp(`(\\d\\+?) (?=(?:${POCITANE})(?![\\p{L}]))`, "gu"), `$1${N}`);
}

/** Totéž pro text s odkazy a zvýrazněním uvnitř. */
export function Cz({ children }: { children: ReactNode }): ReactNode {
  return Children.map(children, (c) => {
    if (typeof c === "string") return cz(c);
    if (isValidElement<{ children?: ReactNode }>(c) && c.props.children != null) {
      return cloneElement(c, undefined, <Cz>{c.props.children}</Cz>);
    }
    return c;
  });
}
