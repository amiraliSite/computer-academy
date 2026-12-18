import Link from 'next/link';
import Icon from '../components/Icons';
import Header from '../components/Header';
import Footer from '../components/Footer';

export default function NotFound() {
  return (
    <>
      <Header />
      <main className="nf">
        <div className="container nf-inner">
          <span className="nf-code grad-text">۴۰۴</span>
          <h1>این صفحه مثل فایل پاک‌شده پیدا نمی‌شود!</h1>
          <p>
            شاید آدرس را اشتباه وارد کرده‌ای یا صفحه جابه‌جا شده است. نگران نباش، کتابخانه موضوعات
            هنوز سر جایش است.
          </p>
          <Link href="/#topics" className="btn btn-primary">
            <Icon name="book" size={16} />
            رفتن به موضوعات
          </Link>
        </div>
      </main>
      <Footer />
    </>
  );
}
