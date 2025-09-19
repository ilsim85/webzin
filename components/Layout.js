// components/Layout.js
import { useState } from "react";
import Link from "next/link";

export default function Layout({ children }) {
  const [open, setOpen] = useState(false);

  const toggleMenu = () => setOpen(!open);
  const closeMenu = () => setOpen(false);

  return (
    <>
      {/* 메뉴 헤더 */}
      <header className="header">
        <div className="logo">부여마을교육 소식지</div>

        {/* PC 메뉴 */}
        <nav className="pc-menu">
          <Link href="#">발간사</Link>
          <Link href="#">소부리마을학교</Link>
          <Link href="#">마을교육체험처</Link>
          <Link href="#">부여교육 이모저모</Link>
        </nav>

        {/* 햄버거 버튼 */}
        <button
          className={`btn-menu ${open ? "active" : ""}`}
          onClick={toggleMenu}
          aria-label="메뉴 열기/닫기"
        >
          <span></span><span></span><span></span>
        </button>
      </header>

      {/* 오버레이 */}
      <div
        className={`overlay ${open ? "active" : ""}`}
        onClick={closeMenu}
      />

      {/* 모바일 메뉴 */}
      <nav className={`mobile-gnb ${open ? "active" : ""}`}>
        <ul className="mobile-gnb__depth1">
          <li><Link href="#">발간사</Link></li>
          <li><Link href="#">소부리마을학교</Link></li>
          <li><Link href="#">마을교육체험처</Link></li>
          <li><Link href="#">부여교육 이모저모</Link></li>
        </ul>
      </nav>

      {/* PC 화면: 사진+발행처 + 본문 */}
      <div className="content">
        <div className="left-column">
          <div className="sidebar">
            <h2>사진화면</h2>
            <p>이벤트 배너/이미지 영역</p>
          </div>
          <div className="footer pc-footer">
            <p>충청남도교육청 발행</p>
          </div>
        </div>
        <main className="main">{children}</main>
      </div>

      {/* 모바일 화면: 본문 밑에 발행처 */}
      <div className="footer mobile-footer">
        <p>충청남도교육청 발행</p>
      </div>
    </>
  );
}
