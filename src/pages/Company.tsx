import { useMemo, useState } from "react";
import { ARTICLES, CATCH, COMPANY, FIRST_CONSULT, MANDALA_BRIDGE, PLACE, PRICE, STATUS, STATUS_LINE } from "../content";
import { buildMailto, CONTACT_EMAIL, CONTACT_LIMITS, CONTACT_TOPICS, copyText, LINE_ID, VOICE_FORM_ENABLED } from "../contact";
import { LineConsultLink } from "../components/LineConsultLink";
import { VoiceFormLink } from "../components/VoiceFormLink";
import { PRIVACY_PATH, TERMS_PATH } from "../legal";

export function Company() {
  const [name, setName] = useState("");
  const [organization, setOrganization] = useState("");
  const [topic, setTopic] = useState<string>(CONTACT_TOPICS[0]);
  const [message, setMessage] = useState("");
  const [opened, setOpened] = useState(false);
  const [copyStatus, setCopyStatus] = useState("");

  const mailto = useMemo(() => buildMailto({ name, organization, topic, message }), [name, organization, topic, message]);

  async function onCopy() {
    const result = await copyText(CONTACT_EMAIL);
    setCopyStatus(result.message);
  }

  return (
    <div className="page">
      <header className="page-hero wrap">
        <p className="eyebrow">{STATUS_LINE}</p>
        <h1>会社概要・お問い合わせ</h1>
        <p className="lead">
          「{CATCH}」。掲載しているのは、商号、設立予定、所在地、事業の柱です。{PLACE}を拠点に、設立に向けた準備を進めています。
        </p>
      </header>
      <section className="wrap company-grid">
        <dl className="profile" data-testid="company-profile">
          <div>
            <dt>商号</dt>
            <dd>{COMPANY}</dd>
          </div>
          <div>
            <dt>設立予定</dt>
            <dd>{STATUS}</dd>
          </div>
          <div>
            <dt>所在地</dt>
            <dd>{PLACE}</dd>
          </div>
          <div>
            <dt>料金</dt>
            <dd>{PRICE}</dd>
          </div>
          <div>
            <dt>相談の入口</dt>
            <dd>
              公式LINE（{LINE_ID}）。{FIRST_CONSULT}です。
            </dd>
          </div>
          <div>
            <dt>事業内容</dt>
            <dd>
              <ol>
                {ARTICLES.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ol>
              <p>
                基礎教育と9マスの並走は、研修・教材の企画制作と、AI アシスタントのソフトウェアの企画開発の中で行います。自社で整えたソフトウェア・データ・教材などの知的財産は、分かりやすい条件で使っていただけるように管理します。{MANDALA_BRIDGE}
              </p>
            </dd>
          </div>
        </dl>
        <div className="contact" data-testid="contact" id="contact" tabIndex={-1}>
          <h2>お問い合わせ</h2>
          <div className="contact-line" data-testid="contact-line">
            <p>
              相談の入口は公式LINE（{LINE_ID}）です。{FIRST_CONSULT}です。新しいタブで開きます。
            </p>
            <LineConsultLink className="btn btn-primary btn-large" testId="contact-line-link" />
          </div>
          {VOICE_FORM_ENABLED ? (
            <div className="contact-voice" data-testid="contact-voice">
              <p>
                ご意見・お問い合わせは、書き込み専用のフォームから送れます。名前は書かなくて大丈夫です。新しいタブで開きます。
              </p>
              <VoiceFormLink className="btn btn-navy btn-large" testId="contact-voice-link" />
            </div>
          ) : null}
          <h3 className="contact-mail-heading">{VOICE_FORM_ENABLED ? "メールでのご相談" : "お問い合わせ"}</h3>
          <p>
            メールでも受け付けています。下の欄に書いて「メール作成画面を開く」を押すと、お使いのメールソフトが開きます。
            <strong>メールソフトが開いたら「送信」を押して完了です。</strong>
          </p>

          <div className="contact-address" data-testid="contact-address">
            <p className="contact-address-label">お問い合わせ先メールアドレス</p>
            <p className="contact-address-value">
              <a href={`mailto:${CONTACT_EMAIL}`} data-testid="contact-mailto-direct">
                {CONTACT_EMAIL}
              </a>
            </p>
            <button type="button" className="btn btn-ghost" onClick={onCopy} data-testid="copy-address">
              メールアドレスをコピー
            </button>
            <p className="status" role="status" aria-live="polite" data-testid="copy-status">
              {copyStatus}
            </p>
          </div>

          <form data-testid="contact-form" onSubmit={(event) => event.preventDefault()} aria-label="お問い合わせの内容">
            <label>
              お名前
              <input value={name} maxLength={CONTACT_LIMITS.name} autoComplete="name" data-testid="contact-name" onChange={(event) => setName(event.target.value)} />
            </label>
            <label>
              会社名・団体名（任意）
              <input
                value={organization}
                maxLength={CONTACT_LIMITS.organization}
                autoComplete="organization"
                data-testid="contact-org"
                onChange={(event) => setOrganization(event.target.value)}
              />
            </label>
            <label>
              ご相談の種類
              <select value={topic} onChange={(event) => setTopic(event.target.value)} data-testid="contact-topic">
                {CONTACT_TOPICS.map((item) => (
                  <option key={item}>{item}</option>
                ))}
              </select>
            </label>
            <label>
              ご相談内容
              <textarea
                rows={5}
                value={message}
                maxLength={CONTACT_LIMITS.message}
                placeholder="ご相談の概要をお書きください（電話番号など、必要なとき以外の個人情報は書かなくて大丈夫です）"
                data-testid="contact-message"
                onChange={(event) => setMessage(event.target.value)}
              />
            </label>
            <p className="help">入力した内容は、この画面の中だけで使い、サイトからは送信も保存もしません。送るかどうかは、開いたメール画面で決められます。</p>
            <a className="btn btn-primary btn-large" href={mailto} data-testid="open-mail" onClick={() => setOpened(true)}>
              メール作成画面を開く
            </a>
            <p className="status" role="status" aria-live="polite" data-testid="mail-status">
              {opened ? "メールソフトが開いたら「送信」を押して完了です。開かないときは、上のメールアドレスをコピーしてお使いください。" : ""}
            </p>
          </form>
        </div>
      </section>
      <section className="wrap company-note">
        <h2>お客さまの声について</h2>
        <p>
          ホームの「お客さまの声」は、掲載イメージ（サンプル・今後実際のご感想へ差し替え予定）です。実在の発言ではありません。今後、実演や勉強会にご参加いただいた方のご感想を、ご承諾のうえで順次掲載します。
        </p>
        <p>
          <a className="btn btn-ghost" href="#/voices">
            掲載イメージを見る
          </a>
        </p>
      </section>
      <section className="wrap company-note" data-testid="company-legal">
        <h2>アプリのプライバシーと利用条件</h2>
        <p>
          アプリ「アムス（Amss）」の個人情報の扱いと利用条件は、次のページで案内しています。
        </p>
        <p className="company-legal-links">
          <a href={PRIVACY_PATH}>プライバシーポリシー</a>
          <a href={TERMS_PATH}>利用規約</a>
        </p>
      </section>
    </div>
  );
}
