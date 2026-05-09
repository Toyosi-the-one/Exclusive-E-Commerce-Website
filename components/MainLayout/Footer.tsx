import { SendHorizonal } from "lucide-react";
import FooterLink from "./FooterLink";
import Link from "next/link";
import PlayStore from "./PlayStore";
import AppStore from "./AppStore";
import QRCode from "./QRCode";

const Footer = () => {
  return (
    <footer className="bg-black absolute bottom-0 w-full pt-20 flex flex-col gap-15">
      <div className="w-full max-w-300 mx-auto">
        <div className="flex justify-between">
          <section className="secton-1 flex flex-col gap-4">
            <div className="flex flex-col gap-6">
              <div className="flex flex-col column1inner gap-6 justify-between">
                <p className="text-white text-2xl font-bold font-heading leading-6">
                  Exclusive
                </p>
                <p className="text-white text-xl font-medium font-body leading-7">
                  Subscribe
                </p>
              </div>
              <p className="text-white text-base font-body font-normal leading-2">
                Get 10% off your first order
              </p>
            </div>

            <div className="size-fit border-white border flex items-center rounded-sm">
              <input
                type="text"
                className="w-54.25 h-12  py-6 pl-4 text-[#FAFAFA] outline-0"
                placeholder="Enter your email"
              />
              <SendHorizonal
                size={24}
                strokeWidth={1.5}
                color="#FAFAFA"
                className="mr-3.75"
              />
            </div>
          </section>

          <section className="section-2">
            <div className="flex flex-col column2inner justify-between gap-6">
              <div>
                <p className="text-white text-xl font-medium font-heading leading-7">
                  Support
                </p>
              </div>
              <div className="h-32 flex flex-col justify-between">
                <p className="text-[#FAFAFA] w-43.75">
                  111 Bijoy sarani, Dhaka, DH 1515, Bangladesh.
                </p>
                <p className="text-[#FAFAFA]">exclusive@gmail.com</p>
                <p className="text-[#FAFAFA]">+88015-88888-9999</p>
              </div>
            </div>
          </section>
          <section className="section-3">
            <div className="column3inner flex flex-col justify-between gap-6">
              <p className="text-white text-xl font-medium font-heading leading-7">
                Account
              </p>
              <ul className="flex flex-col gap-4">
                <FooterLink>My Account</FooterLink>
                <FooterLink>Login / Register</FooterLink>
                <FooterLink>Cart</FooterLink>
                <FooterLink>Wishlist</FooterLink>
                <FooterLink>Shop</FooterLink>
              </ul>
            </div>
          </section>
          <section className="section-4">
            <div className="column4inner flex flex-col gap-6">
              <p className="text-white text-xl font-medium font-heading leading-7">
                Quick Link
              </p>
              <ul className="flex flex-col gap-4">
                <FooterLink>Privacy Policy</FooterLink>
                <FooterLink>Terms of Use</FooterLink>
                <FooterLink>FAQ</FooterLink>
                <FooterLink>Contact</FooterLink>

                {/* {[
                  { name: "Privacy Policy", href: "#" },
                  { name: "Terms of Use", href: "#" },
                  { name: "FAQ", href: "#" },
                  { name: "Contact", href: "#" },
                ].map(({ name, href }, i) => (
                  <FooterLink href={href} key={i}>
                    {name}
                  </FooterLink>
                ))} */}
              </ul>
            </div>
          </section>
          <section className="section-5">
            <div className="column4inner flex flex-col justify-between gap-6">
              <p className="text-white text-xl font-medium font-heading leading-7">
                Download App
              </p>
              <div className="flex flex-col gap-2">
                <p className="text-xs leading-4.5 text-[#FAFAFA]/70">
                  Save $3 with App New User Only
                </p>
                <div className="flex gap-2">
                  <QRCode />
                  {/*QR Code + Playstore Icons*/}
                  <div className="flex flex-col gap-1">
                    {/*Playstore Icons Only*/}
                    <PlayStore />
                    <AppStore />
                  </div>
                </div>
              </div>
              <div className="flex gap-6">
                <Link href="#">
                  <svg
                    width="11"
                    height="18"
                    viewBox="0 0 11 18"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M6 7H10.5L10 9H6V18H4V9H0V7H4V5.128C4 3.345 4.186 2.698 4.534 2.046C4.87501 1.40181 5.40181 0.875009 6.046 0.534C6.698 0.186 7.345 0 9.128 0C9.65 0 10.108 0.0500001 10.5 0.15V2H9.128C7.804 2 7.401 2.078 6.99 2.298C6.686 2.46 6.46 2.686 6.298 2.99C6.078 3.401 6 3.804 6 5.128V7Z"
                      fill="white"
                    />
                  </svg>
                </Link>
                <Link href="#">
                  <svg
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <g clipPath="url(#clip0_848_1563)">
                      <path
                        d="M14.1211 4.44336C14.9979 4.09254 15.9592 4.00852 16.8838 4.20117C17.8082 4.39388 18.6557 4.85462 19.3193 5.52637L19.3486 5.55664H19.3906C19.7296 5.55426 20.0806 5.59738 20.498 5.53809C20.882 5.48352 21.3278 5.34203 21.915 5.00977C21.6091 6.49447 21.4324 7.16729 20.7646 8.08301L20.7451 8.10938V8.14258C20.7451 11.9414 19.5781 14.7564 17.8262 16.7393C16.0729 18.7234 13.7275 19.8816 11.3623 20.3535C9.7452 20.6761 7.754 20.5731 5.99609 20.2109C5.11794 20.03 4.30096 19.7842 3.62012 19.4971C3.03699 19.2511 2.56006 18.9759 2.22949 18.6885C2.6606 18.6463 3.41195 18.553 4.24414 18.3594C5.24389 18.1267 6.37194 17.749 7.20312 17.1406L7.31934 17.0557L7.19922 16.9766C6.50766 16.5207 4.81165 15.4984 3.73145 13.5166C2.66701 11.5637 2.19288 8.66296 3.91406 4.42578C5.57929 6.34325 7.27273 7.66041 8.99512 8.36719C9.57627 8.60556 9.94226 8.72333 10.2314 8.79102C10.5195 8.85841 10.7322 8.8754 10.9922 8.91113L11.2871 8.95215L11.1074 8.77148C11.1323 7.84188 11.4255 6.93867 11.9541 6.17285C12.4906 5.3958 13.2444 4.79414 14.1211 4.44336ZM15.9053 5.90137C15.119 5.90124 14.3638 6.20994 13.8027 6.76074C13.3119 7.24267 13.0038 7.87627 12.9248 8.55371L12.9053 8.84668L12.877 10.4209C12.8756 10.4914 12.8592 10.5613 12.8291 10.625C12.799 10.6887 12.7556 10.7452 12.7021 10.791C12.6487 10.8368 12.5861 10.8716 12.5186 10.8916C12.4511 10.9115 12.3802 10.9166 12.3105 10.9072L10.749 10.6953C8.71753 10.4183 6.7663 9.48248 4.88965 7.91895L4.75781 7.80859L4.72754 7.97754C4.42573 9.64812 4.56793 11.0709 5.14746 12.3018C5.72674 13.532 6.73875 14.5607 8.15625 15.4521L9.90234 16.5498C9.97145 16.5932 10.0296 16.6529 10.0703 16.7236C10.111 16.7944 10.1339 16.8744 10.1367 16.9561C10.1395 17.0377 10.1217 17.1189 10.0859 17.1924C10.0501 17.2658 9.99667 17.3299 9.93066 17.3779L8.33887 18.541L8.11523 18.7041L8.3916 18.7207C9.34472 18.7801 10.2532 18.738 11.0098 18.5879C13.3887 18.1129 15.375 16.9789 16.7656 15.2207C18.1559 13.4627 18.9453 11.0883 18.9453 8.14258C18.9453 7.99705 18.8715 7.78499 18.7441 7.55762C18.6144 7.32598 18.4211 7.06491 18.167 6.82031C17.6584 6.33085 16.8999 5.90145 15.9053 5.90137Z"
                        fill="white"
                        stroke="black"
                        strokeWidth="0.2"
                      />
                    </g>
                    <defs>
                      <clipPath id="clip0_848_1563">
                        <rect width="24" height="24" fill="white" />
                      </clipPath>
                    </defs>
                  </svg>
                </Link>
                <Link href="#">
                  <svg
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M17 3H7C5.93913 3 4.92172 3.42143 4.17157 4.17157C3.42143 4.92172 3 5.93913 3 7V17C3 18.0609 3.42143 19.0783 4.17157 19.8284C4.92172 20.5786 5.93913 21 7 21H17C18.0609 21 19.0783 20.5786 19.8284 19.8284C20.5786 19.0783 21 18.0609 21 17V7C21 5.93913 20.5786 4.92172 19.8284 4.17157C19.0783 3.42143 18.0609 3 17 3Z"
                      stroke="white"
                      strokeWidth="1.5"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M12 16C13.0609 16 14.0783 15.5786 14.8284 14.8284C15.5786 14.0783 16 13.0609 16 12C16 10.9391 15.5786 9.92172 14.8284 9.17157C14.0783 8.42143 13.0609 8 12 8C10.9391 8 9.92172 8.42143 9.17157 9.17157C8.42143 9.92172 8 10.9391 8 12C8 13.0609 8.42143 14.0783 9.17157 14.8284C9.92172 15.5786 10.9391 16 12 16V16Z"
                      stroke="white"
                      strokeWidth="1.5"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M17.5 7.5C17.7652 7.5 18.0196 7.39464 18.2071 7.20711C18.3946 7.01957 18.5 6.76522 18.5 6.5C18.5 6.23478 18.3946 5.98043 18.2071 5.79289C18.0196 5.60536 17.7652 5.5 17.5 5.5C17.2348 5.5 16.9804 5.60536 16.7929 5.79289C16.6054 5.98043 16.5 6.23478 16.5 6.5C16.5 6.76522 16.6054 7.01957 16.7929 7.20711C16.9804 7.39464 17.2348 7.5 17.5 7.5Z"
                      fill="white"
                    />
                  </svg>
                </Link>
                <Link href="#">
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 18 18"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M8.5 6.05C9.417 5.113 10.611 4.5 12 4.5C13.4587 4.5 14.8576 5.07946 15.8891 6.11091C16.9205 7.14236 17.5 8.54131 17.5 10V17.5H15.5V10C15.5 9.07174 15.1313 8.1815 14.4749 7.52513C13.8185 6.86875 12.9283 6.5 12 6.5C11.0717 6.5 10.1815 6.86875 9.52513 7.52513C8.86875 8.1815 8.5 9.07174 8.5 10V17.5H6.5V5H8.5V6.05ZM1.5 3C1.10218 3 0.720644 2.84196 0.43934 2.56066C0.158035 2.27936 0 1.89782 0 1.5C0 1.10218 0.158035 0.720644 0.43934 0.43934C0.720644 0.158035 1.10218 0 1.5 0C1.89782 0 2.27936 0.158035 2.56066 0.43934C2.84196 0.720644 3 1.10218 3 1.5C3 1.89782 2.84196 2.27936 2.56066 2.56066C2.27936 2.84196 1.89782 3 1.5 3ZM0.5 5H2.5V17.5H0.5V5Z"
                      fill="white"
                    />
                  </svg>
                </Link>
              </div>
            </div>
          </section>
        </div>
      </div>
      <div className="coporation flex justify-center border-t-[0.5] border-white/10">
        <p className="text-[#F9F9F933] text-base leading-6 font-normal mt-4 mb-6">
          &copy; Copyright Rimel 2022. All right reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
