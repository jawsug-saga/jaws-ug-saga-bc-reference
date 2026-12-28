import en from './en';

export type Lang = 'ja' | 'en';

const JAPANESE = /[\u3040-\u30ff\u4e00-\u9fff]/;

/** 日本語は / 、英語は /en/ 以下に出力する */
export const langPaths = [{ params: { lang: undefined } }, { params: { lang: 'en' } }];

export function localePath(lang: Lang, path: string): string {
  return lang === 'en' ? `/en${path}` : path;
}

/**
 * 日本語の原文をそのままキーにして翻訳を引く。
 * 訳し漏れに気づけるよう、英訳がなければビルドを失敗させる。
 */
export function useLang(param: string | undefined) {
  const lang: Lang = param === 'en' ? 'en' : 'ja';
  const t = (ja: string, vars: Record<string, string | number> = {}): string => {
    const text = lang === 'ja' || !JAPANESE.test(ja) ? ja : en[ja];
    if (text === undefined) throw new Error(`英訳がありません（src/i18n/en.ts に追加してください）: ${ja}`);
    return text.replace(/\{(\w+)\}/g, (_, key) => String(vars[key]));
  };
  return { lang, t, path: (p: string) => localePath(lang, p) };
}
