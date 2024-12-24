"use client";
import { useToast } from "@/src/hooks/use-toast";
import axios from "axios";
import { useLenis } from "lenis/react";
import Link from "next/link";
import { useForm } from "react-hook-form";

export default function Footer() {
  const lenis = useLenis();
  const { toast } = useToast();

  const {
    register,
    handleSubmit,
    formState: { errors },
    resetField,
  } = useForm({ defaultValues: { email: "" } });

  const subScribe = async (data: any) => {
    try {
      const res = await axios.post(
        "https://testing.api.stepbytech.com/api/landing/newsletter-subscription",
        {
          email: data.email,
        },
        {
          headers: {
            "x-api-key": `${process.env.NEXT_PUBLIC_AUTH_API_KEY}`,
          },
        },
      );
      if (res.data.message === "success") {
        resetField("email");
        toast({
          title: "Success",
          description: res.data.data.result,
          variant: "default",
        });
      }
    } catch (error) {
      console.log(error);
    }
  };
  return (
    <footer className='mx-1 mb-1 flex h-max flex-col justify-between bg-black px-[1.25rem] pb-4 pt-[3.125rem] text-white sm:h-[400px] sm:flex-row sm:px-8 sm:py-6 xl:h-[25rem]'>
      <div className='mb-[6.25rem] flex flex-col items-start justify-between'>
        <div className='flex flex-col gap-[1.25rem]'>
          <div className='flex items-start gap-2'>
            <h2 className='text-[1.75rem] font-medium leading-[100%]'>Stepbytech</h2>
          </div>
          <Link href='https://www.vidnik.co.uk' target='_blank'>
            <svg
              className='h-[2.75rem] w-[6.25rem]'
              width='103'
              height='43'
              viewBox='0 0 103 43'
              fill='none'
              xmlns='http://www.w3.org/2000/svg'
            >
              <rect
                x='0.82714'
                y='0.32714'
                width='101.592'
                height='41.546'
                rx='20.773'
                fill='url(#paint0_linear_63_676)'
              />
              <rect
                x='0.82714'
                y='0.32714'
                width='101.592'
                height='41.546'
                rx='20.773'
                stroke='url(#paint1_linear_63_676)'
                strokeWidth='0.65428'
              />
              <path
                fillRule='evenodd'
                clipRule='evenodd'
                d='M21.9153 31.7321C21.4007 31.7319 20.8924 31.6358 20.4258 31.4505C19.9593 31.2652 19.5458 30.9952 19.2143 30.6593C19.9334 30.1858 20.8395 29.9687 21.7424 30.0534C22.6452 30.1381 23.4744 30.5181 24.0558 31.1135C23.44 31.5161 22.6854 31.7336 21.9097 31.7321H21.9153ZM23.4669 28.2285C23.466 27.568 23.7208 26.9259 24.1917 26.4018C24.8867 26.8994 25.3303 27.6063 25.4305 28.3757C25.5307 29.1452 25.2797 29.918 24.7297 30.5336C24.3351 30.2512 24.0176 29.8985 23.7994 29.5003C23.5813 29.1021 23.4678 28.668 23.4669 28.2285ZM18.212 29.0694C17.7135 28.9557 17.2502 28.7501 16.855 28.467C16.4597 28.184 16.142 27.8303 15.9243 27.4311C16.763 27.1362 17.7028 27.1289 18.5478 27.4107C19.3928 27.6924 20.0778 28.2416 20.46 28.9437C19.7692 29.1853 18.9878 29.2433 18.212 29.0694ZM20.7772 26.0248C20.9774 25.3889 21.4171 24.8268 22.0286 24.4252C22.5479 25.0595 22.7611 25.84 22.6241 26.6049C22.487 27.3697 22.0101 28.0601 21.2925 28.5329C20.9971 28.1724 20.7978 27.761 20.7088 27.3277C20.6198 26.8943 20.6431 26.4496 20.7772 26.0248ZM14.871 25.4836C14.4737 25.204 14.1528 24.8537 13.9307 24.4572C13.7087 24.0607 13.5909 23.6275 13.5856 23.1881C14.4935 23.2143 15.3544 23.5394 15.9878 24.0952C16.6211 24.651 16.9778 25.3945 16.9832 26.1698C16.2098 26.1456 15.4674 25.9044 14.871 25.4836ZM18.682 23.6279C19.1916 23.0963 19.8768 22.758 20.6073 22.613C20.7721 23.3751 20.5863 24.162 20.0884 24.8101C19.5906 25.4582 18.8191 25.9175 17.9345 26.0925C17.8406 25.66 17.8588 25.2152 17.988 24.7894C18.1171 24.3636 18.354 23.9671 18.682 23.6279ZM14.2651 21.2454C13.9661 20.8872 13.7625 20.4776 13.6686 20.0451C13.5746 19.6127 13.5927 19.168 13.7215 18.7421C14.5904 18.9679 15.3232 19.4717 15.7665 20.1483C16.2099 20.8248 16.3293 21.6214 16.0998 22.3714C15.3597 22.1786 14.7148 21.7828 14.2651 21.2454ZM18.5121 20.2934C19.1419 19.9101 19.9022 19.7148 20.6752 19.7376C20.6015 20.5088 20.1828 21.2261 19.5059 21.7408C18.829 22.2555 17.9459 22.528 17.0398 22.5019C17.0813 22.0637 17.2346 21.6385 17.4889 21.2562C17.7432 20.8738 18.0925 20.5436 18.5121 20.2886V20.2934ZM14.7861 16.9444C14.6347 16.5237 14.5933 16.0798 14.6647 15.644C14.7362 15.2081 14.9187 14.7909 15.1994 14.4218C15.9388 14.8711 16.4459 15.547 16.6148 16.3081C16.7837 17.0691 16.6011 17.8564 16.1055 18.5053C15.4771 18.1225 15.0135 17.5741 14.7861 16.9444ZM19.169 17.186C19.9074 16.9941 20.6992 17.0145 21.4227 17.244C21.0674 17.9561 20.4045 18.5241 19.5715 18.83C18.7385 19.136 17.7994 19.1564 16.9492 18.8871C17.1521 18.4835 17.4559 18.1225 17.8393 17.8295C18.2227 17.5366 18.6765 17.3186 19.169 17.1909V17.186ZM16.9379 13.5084C16.8076 12.5903 17.1757 11.7204 17.8609 11.0922C18.4957 11.6453 18.856 12.3862 18.8665 13.1605C18.8771 13.9347 18.5371 14.6826 17.9175 15.2482C17.3754 14.7761 17.031 14.1646 16.9379 13.5084ZM21.2019 14.4073C21.969 14.3291 22.745 14.4684 23.4103 14.8036C22.913 15.4511 22.143 15.9107 21.2596 16.087C20.3762 16.2633 19.4472 16.1429 18.665 15.7508C18.9473 15.3824 19.3207 15.0712 19.759 14.8391C20.1972 14.607 20.6897 14.4597 21.2019 14.4073ZM21.7511 11.1163C22.3563 10.7071 23.1026 10.4795 23.8746 10.4688C23.8471 11.2429 23.4709 11.9783 22.8245 12.5219C22.178 13.0655 21.3109 13.3756 20.4034 13.3876C20.42 12.948 20.5493 12.5168 20.7821 12.1244C21.0149 11.732 21.3457 11.3879 21.7511 11.1163Z'
                fill='white'
              />
              <path
                d='M38.5007 13.6979H40.8875L42.4499 19.0996H40.6049L40.4007 18.0632H39.0032L38.7755 19.0996H37.0089L38.5007 13.6979ZM40.2123 17.0975L39.702 14.7343L39.1681 17.0975H40.2123ZM43.2054 13.6979H45.1525C45.9586 13.6979 46.5815 13.8549 47.0211 14.169C47.466 14.483 47.6885 14.9227 47.6885 15.488C47.6885 15.8439 47.5786 16.1554 47.3587 16.4223C47.1441 16.6892 46.8484 16.896 46.4715 17.0426C46.0999 17.1839 45.6864 17.2545 45.231 17.2545H44.9013V19.0996H43.2054V13.6979ZM45.2389 16.1632C45.5163 16.1632 45.7309 16.1056 45.8827 15.9905C46.0345 15.8753 46.1104 15.7078 46.1104 15.488C46.1104 15.2681 46.0345 15.1033 45.8827 14.9934C45.7361 14.8834 45.5215 14.8285 45.2389 14.8285H44.9013V16.1475C45.006 16.158 45.1185 16.1632 45.2389 16.1632ZM48.5397 13.6979H50.4868C51.2929 13.6979 51.9158 13.8549 52.3555 14.169C52.8004 14.483 53.0228 14.9227 53.0228 15.488C53.0228 15.8439 52.9129 16.1554 52.6931 16.4223C52.4785 16.6892 52.1827 16.896 51.8059 17.0426C51.4342 17.1839 51.0207 17.2545 50.5653 17.2545H50.2356V19.0996H48.5397V13.6979ZM50.5732 16.1632C50.8506 16.1632 51.0652 16.1056 51.217 15.9905C51.3688 15.8753 51.4447 15.7078 51.4447 15.488C51.4447 15.2681 51.3688 15.1033 51.217 14.9934C51.0704 14.8834 50.8558 14.8285 50.5732 14.8285H50.2356V16.1475C50.3403 16.158 50.4528 16.1632 50.5732 16.1632ZM58.1964 19.2252C57.6311 19.2252 57.1286 19.1048 56.6889 18.8641C56.2545 18.6233 55.9142 18.2909 55.6682 17.8669C55.4275 17.4377 55.3071 16.951 55.3071 16.4066C55.3071 15.857 55.4275 15.3676 55.6682 14.9384C55.9142 14.5092 56.2545 14.1768 56.6889 13.9413C57.1286 13.7005 57.6311 13.5801 58.1964 13.5801C58.7617 13.5801 59.2615 13.7005 59.696 13.9413C60.1357 14.1768 60.4759 14.5092 60.7167 14.9384C60.9627 15.3624 61.0857 15.8518 61.0857 16.4066C61.0857 16.951 60.9627 17.4377 60.7167 17.8669C60.4759 18.2909 60.1357 18.6233 59.696 18.8641C59.2563 19.1048 58.7564 19.2252 58.1964 19.2252ZM58.1964 17.7963C58.5261 17.7963 58.7957 17.668 59.0051 17.4116C59.2197 17.1551 59.327 16.8175 59.327 16.3987C59.327 16.1213 59.2772 15.8753 59.1778 15.6607C59.0836 15.4409 58.9501 15.2708 58.7774 15.1504C58.6046 15.0248 58.4084 14.9619 58.1885 14.9619C57.9739 14.9619 57.7802 15.0248 57.6075 15.1504C57.4348 15.2708 57.3013 15.4409 57.2071 15.6607C57.1129 15.8753 57.0658 16.1213 57.0658 16.3987C57.0658 16.8175 57.1705 17.1551 57.3798 17.4116C57.5892 17.668 57.8614 17.7963 58.1964 17.7963ZM62.0738 13.6979H65.7953V14.8913H63.7618V15.9826H65.6461V16.9719H63.7618V19.0996H62.0738V13.6979ZM35.9126 24.8913H34.7898V23.6979H38.8647V24.8913H37.7419V29.0996H35.9126V24.8913ZM39.8394 23.6979H41.606V25.8491H43.2783V23.6979H45.0527V29.0996H43.2783V26.9797H41.606V29.0996H39.8394V23.6979ZM46.3085 23.6979H50.1007V24.8913H48.2164V25.8727H49.9358V26.862H48.2164V27.9062H50.1007V29.0996H46.3085V23.6979ZM52.9135 23.6979H55.261C55.8263 23.6979 56.3262 23.8104 56.7606 24.0355C57.2003 24.2606 57.5405 24.5746 57.7813 24.9776C58.0273 25.3807 58.1503 25.8413 58.1503 26.3595C58.1503 26.9038 58.0299 27.3828 57.7891 27.7963C57.5536 28.2098 57.216 28.5317 56.7763 28.762C56.3419 28.9871 55.8368 29.0996 55.261 29.0996H52.9135V23.6979ZM55.1825 27.6864C55.5751 27.6864 55.8734 27.5634 56.0775 27.3174C56.2869 27.0661 56.3916 26.7416 56.3916 26.3438C56.3916 25.9669 56.2895 25.6686 56.0854 25.4487C55.8865 25.2237 55.5855 25.1111 55.1825 25.1111H54.6486V27.6864H55.1825ZM60.0735 23.6979H62.4603L64.0228 29.0996H62.1777L61.9735 28.0632H60.576L60.3483 29.0996H58.5818L60.0735 23.6979ZM61.7851 27.0975L61.2748 24.7343L60.7409 27.0975H61.7851ZM65.4078 27.6L63.8533 23.6979H65.4942L66.2558 26.1239L67.0017 23.6979H68.729L67.0959 27.6V29.0996H65.4078V27.6Z'
                fill='white'
              />
              <path
                fillRule='evenodd'
                clipRule='evenodd'
                d='M81.3312 31.7321C81.8458 31.7319 82.3542 31.6358 82.8207 31.4505C83.2873 31.2652 83.7008 30.9952 84.0323 30.6593C83.3132 30.1858 82.407 29.9687 81.5042 30.0534C80.6014 30.1381 79.7722 30.5181 79.1908 31.1135C79.8066 31.5161 80.5612 31.7336 81.3369 31.7321H81.3312ZM79.7797 28.2285C79.7806 27.568 79.5258 26.9259 79.0548 26.4018C78.3599 26.8994 77.9163 27.6063 77.8161 28.3757C77.7159 29.1452 77.9669 29.918 78.5169 30.5336C78.9115 30.2512 79.229 29.8985 79.4471 29.5003C79.6653 29.1021 79.7788 28.668 79.7797 28.2285ZM85.0346 29.0694C85.5331 28.9557 85.9963 28.7501 86.3916 28.467C86.7869 28.184 87.1046 27.8303 87.3223 27.4311C86.4835 27.1362 85.5437 27.1289 84.6988 27.4107C83.8538 27.6924 83.1688 28.2416 82.7865 28.9437C83.4774 29.1853 84.2588 29.2433 85.0346 29.0694ZM82.4694 26.0248C82.2692 25.3889 81.8295 24.8268 81.218 24.4252C80.6987 25.0595 80.4854 25.84 80.6225 26.6049C80.7596 27.3697 81.2364 28.0601 81.9541 28.5329C82.2495 28.1724 82.4488 27.761 82.5378 27.3277C82.6268 26.8943 82.6035 26.4496 82.4694 26.0248ZM88.3756 25.4836C88.7729 25.204 89.0938 24.8537 89.3158 24.4572C89.5379 24.0607 89.6557 23.6275 89.661 23.1881C88.753 23.2143 87.8922 23.5394 87.2588 24.0952C86.6255 24.651 86.2687 25.3945 86.2634 26.1698C87.0368 26.1456 87.7792 25.9044 88.3756 25.4836ZM84.5646 23.6279C84.055 23.0963 83.3698 22.758 82.6393 22.613C82.4745 23.3751 82.6603 24.162 83.1582 24.8101C83.656 25.4582 84.4275 25.9175 85.3121 26.0925C85.406 25.66 85.3878 25.2152 85.2586 24.7894C85.1295 24.3636 84.8926 23.9671 84.5646 23.6279ZM88.9815 21.2454C89.2805 20.8872 89.4841 20.4776 89.578 20.0451C89.6719 19.6127 89.6539 19.168 89.5251 18.7421C88.6562 18.9679 87.9234 19.4717 87.48 20.1483C87.0367 20.8248 86.9173 21.6214 87.1468 22.3714C87.8869 22.1786 88.5317 21.7828 88.9815 21.2454ZM84.7345 20.2934C84.1047 19.9101 83.3444 19.7148 82.5714 19.7376C82.6451 20.5088 83.0638 21.2261 83.7407 21.7408C84.4176 22.2555 85.3007 22.528 86.2068 22.5019C86.1653 22.0637 86.012 21.6385 85.7577 21.2562C85.5033 20.8738 85.1541 20.5436 84.7345 20.2886V20.2934ZM88.4605 16.9444C88.6118 16.5237 88.6533 16.0798 88.5818 15.644C88.5104 15.2081 88.3279 14.7909 88.0472 14.4218C87.3078 14.8711 86.8007 15.547 86.6318 16.3081C86.4629 17.0691 86.6454 17.8565 87.1411 18.5053C87.7695 18.1225 88.2331 17.5741 88.4605 16.9444ZM84.0776 17.186C83.3392 16.9941 82.5474 17.0145 81.8239 17.244C82.1792 17.9561 82.8421 18.5241 83.6751 18.83C84.5081 19.136 85.4472 19.1564 86.2974 18.8871C86.0945 18.4835 85.7907 18.1225 85.4073 17.8295C85.0238 17.5366 84.57 17.3186 84.0776 17.1909V17.186ZM86.3087 13.5084C86.439 12.5903 86.0709 11.7204 85.3857 11.0922C84.7509 11.6453 84.3906 12.3862 84.3801 13.1605C84.3695 13.9347 84.7095 14.6826 85.3291 15.2482C85.8712 14.7761 86.2156 14.1646 86.3087 13.5084ZM82.0447 14.4073C81.2776 14.3291 80.5016 14.4684 79.8363 14.8036C80.3336 15.4511 81.1036 15.9107 81.987 16.087C82.8704 16.2633 83.7994 16.1429 84.5816 15.7508C84.2993 15.3824 83.9259 15.0712 83.4876 14.8391C83.0493 14.607 82.5569 14.4597 82.0447 14.4073ZM81.4955 11.1163C80.8903 10.7071 80.144 10.4795 79.372 10.4688C79.3995 11.2429 79.7756 11.9783 80.4221 12.5219C81.0686 13.0655 81.9357 13.3756 82.8432 13.3876C82.8266 12.948 82.6973 12.5168 82.4645 12.1244C82.2316 11.732 81.9009 11.3879 81.4955 11.1163Z'
                fill='white'
              />
              <defs>
                <linearGradient
                  id='paint0_linear_63_676'
                  x1='6.33106'
                  y1='7.52422'
                  x2='100.035'
                  y2='33.125'
                  gradientUnits='userSpaceOnUse'
                >
                  <stop />
                  <stop offset='1' stopColor='#6A6F64' stopOpacity='0.2' />
                </linearGradient>
                <linearGradient
                  id='paint1_linear_63_676'
                  x1='16.2344'
                  y1='5.58554'
                  x2='42.2049'
                  y2='61.8418'
                  gradientUnits='userSpaceOnUse'
                >
                  <stop stopColor='#A3A3A3' stopOpacity='0.45' />
                  <stop offset='1' stopColor='#3D3D3D' stopOpacity='0.2' />
                </linearGradient>
              </defs>
            </svg>
          </Link>
        </div>
        <ul className='hidden flex-col gap-2 text-base sm:flex'>
          <li className='flex items-end gap-[.625rem]'>
            <Link href='https://x.com/StepByTech1' target='_blank' className='!translate-y-0 hover:underline'>
              x
            </Link>
            <svg
              className='h-auto w-[0.625rem]'
              width='10'
              height='9'
              viewBox='0 0 10 9'
              fill='none'
              xmlns='http://www.w3.org/2000/svg'
            >
              <path
                d='M1.42383 8.0582L8.46303 1.01953M8.46303 1.01953L2.15564 1.01953M8.46303 1.01953V7.32692'
                stroke='#FFFCF1'
                strokeLinecap='round'
                strokeLinejoin='round'
              />
            </svg>
          </li>
          <li className='flex items-end gap-[.625rem]'>
            <Link
              href='https://www.facebook.com/profile.php?id=100083937965148'
              target='_blank'
              className='!translate-y-0 hover:underline'
            >
              Facebook
            </Link>
            <svg
              className='h-auto w-[0.625rem]'
              width='10'
              height='9'
              viewBox='0 0 10 9'
              fill='none'
              xmlns='http://www.w3.org/2000/svg'
            >
              <path
                d='M1.42383 8.0582L8.46303 1.01953M8.46303 1.01953L2.15564 1.01953M8.46303 1.01953V7.32692'
                stroke='#FFFCF1'
                strokeLinecap='round'
                strokeLinejoin='round'
              />
            </svg>
          </li>
          <li className='flex items-end gap-[.625rem]'>
            <Link
              href='https://www.instagram.com/stepbytech/'
              target='_blank'
              className='!translate-y-0 hover:underline'
            >
              Instagram
            </Link>
            <svg
              className='h-auto w-[0.625rem]'
              width='10'
              height='9'
              viewBox='0 0 10 9'
              fill='none'
              xmlns='http://www.w3.org/2000/svg'
            >
              <path
                d='M1.42383 8.0582L8.46303 1.01953M8.46303 1.01953L2.15564 1.01953M8.46303 1.01953V7.32692'
                stroke='#FFFCF1'
                strokeLinecap='round'
                strokeLinejoin='round'
              />
            </svg>
          </li>
          <li className='flex items-end gap-[.625rem]'>
            <Link
              href='https://www.linkedin.com/company/stepbytech1/'
              target='_blank'
              className='!translate-y-0 hover:underline'
            >
              LinkedIn
            </Link>
            <svg
              className='h-auto w-[0.625rem]'
              width='10'
              height='9'
              viewBox='0 0 10 9'
              fill='none'
              xmlns='http://www.w3.org/2000/svg'
            >
              <path
                d='M1.42383 8.0582L8.46303 1.01953M8.46303 1.01953L2.15564 1.01953M8.46303 1.01953V7.32692'
                stroke='#FFFCF1'
                strokeLinecap='round'
                strokeLinejoin='round'
              />
            </svg>
          </li>
        </ul>
      </div>
      <div className='flex basis-[65%] flex-col justify-between gap-[3.125rem] sm:gap-[1.25rem]'>
        <div className='flex justify-between'>
          <div className='flex flex-col gap-[10vw] sm:flex-row'>
            <div className='flex flex-col gap-[2rem]'>
              <div className='flex flex-col gap-2'>
                <span className='text-[.625rem] text-[#d4d5d996]'>Contact us</span>
                <Link
                  href='tel:+97145298418'
                  className='text-[0.875rem] leading-[120%] text-[#D4D5D9] hover:underline'
                  target='_blank'
                >
                  +971 4 529 8418
                </Link>
              </div>
              <div className='flex flex-col gap-2'>
                <span className='text-[0.625rem] text-[#d4d5d996]'>Email</span>
                <Link
                  href='mailto:info@stepbytech.com'
                  target='_blank'
                  className='text-[.875rem] leading-[120%] text-[#D4D5D9] hover:underline'
                >
                  info@stepbytech.com
                </Link>
              </div>
            </div>
            <div className='flex flex-col gap-[2rem]'>
              <div className='flex flex-col gap-2'>
                <span className='text-[0.625rem] text-[#d4d5d996]'>ADDRESS</span>
                <Link
                  href={"https://maps.app.goo.gl/kokVx1qt5YvmwVPi8"}
                  target='_blank'
                  className='text-[0.875rem] leading-[120%] text-[#D4D5D9] hover:underline'
                >
                  302E, A1 Building, Dubai Digital Parks, Dubai
                </Link>
              </div>
              <div className='flex flex-col gap-2'>
                <span className='text-[0.625rem] text-[#d4d5d996]'>Opening hours</span>
                <span className='text-[1.25rem] leading-[120%] text-[#D4D5D9]'>9am—6pm</span>
              </div>
            </div>
          </div>
          <button
            onClick={() =>
              lenis?.scrollTo(0, {
                duration: 1,
                easing: (i) => 1 - Math.pow(1 - i, 4),
              })
            }
            className='test hidden size-[2.5rem] shrink-0 items-center justify-center rounded-full bg-white sm:flex'
          >
            <svg
              className='size-4'
              width='15'
              height='16'
              viewBox='0 0 15 16'
              fill='none'
              xmlns='http://www.w3.org/2000/svg'
            >
              <path d='M7.5 16L7.5 2M7.5 2L1.5 8M7.5 2L13.5 8' stroke='#18191B' strokeWidth='1.5' />
            </svg>
          </button>
        </div>
        <div className='flex flex-1 flex-col justify-between gap-0 sm:flex-row sm:gap-[3.125rem]'>
          <div className='flex flex-1 flex-col items-start justify-end gap-[1.875rem] border-b border-[#FFFFFF1A] sm:items-center md:flex-row md:justify-between'>
            <div className='flex flex-col gap-2'>
              <h4 className='text-[1.5rem] font-medium leading-[133%]'>Join our newsletter</h4>
              <span className='text-[0.875rem] leading-[1.25rem] text-[#EFEDFDB2]'>
                Keep up to date with everything Reflect
              </span>
            </div>
            <form
              onSubmit={handleSubmit(subScribe)}
              className='relative flex w-full items-center gap-2 sm:w-auto sm:justify-end md:flex-1 md:items-stretch'
            >
              <input
                {...register("email", {
                  required: {
                    value: true,
                    message: "Email is required",
                  },
                  pattern: {
                    value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,4}$/i,
                    message: "Invalid email address",
                  },
                })}
                type='email'
                className='max-w-[18.75rem] flex-1 rounded-[.5rem] border border-[#FFFFFF6E] bg-transparent px-3 py-[0.625rem] text-[0.875rem] text-white outline-none placeholder:text-[#EFEDFD99]'
                placeholder='Enter your email '
              />
              {errors.email && (
                <span className='absolute right-[11.25rem] text-[0.625rem] text-[#FF0000]'>{errors.email.message}</span>
              )}
              <button
                type='submit'
                className='h-[2.75rem] rounded-[0.5rem] bg-[#303030] px-4 py-2 text-[0.875rem] font-medium leading-[1.25rem] text-[#F4F0FF]'
                style={{
                  boxShadow: "0px 0px 12px 0px #FFFFFF14 inset",
                }}
              >
                Subscribe
              </button>
            </form>
          </div>
          <ul className='mb-[9.375rem] mt-[5.625rem] flex flex-col gap-2 text-base sm:hidden'>
            <li className='flex items-end gap-[0.625rem]'>
              <Link href='https://x.com/StepByTech1' target='_blank' className='!translate-y-0 hover:underline'>
                x
              </Link>
              <svg width='10' height='9' viewBox='0 0 10 9' fill='none' xmlns='http://www.w3.org/2000/svg'>
                <path
                  d='M1.42383 8.0582L8.46303 1.01953M8.46303 1.01953L2.15564 1.01953M8.46303 1.01953V7.32692'
                  stroke='#FFFCF1'
                  strokeLinecap='round'
                  strokeLinejoin='round'
                />
              </svg>
            </li>
            <li className='flex items-end gap-[0.625rem]'>
              <Link
                href='https://www.facebook.com/profile.php?id=100083937965148'
                target='_blank'
                className='!translate-y-0 hover:underline'
              >
                Facebook
              </Link>
              <svg width='10' height='9' viewBox='0 0 10 9' fill='none' xmlns='http://www.w3.org/2000/svg'>
                <path
                  d='M1.42383 8.0582L8.46303 1.01953M8.46303 1.01953L2.15564 1.01953M8.46303 1.01953V7.32692'
                  stroke='#FFFCF1'
                  strokeLinecap='round'
                  strokeLinejoin='round'
                />
              </svg>
            </li>
            <li className='flex items-end gap-[0.625rem]'>
              <Link
                href='https://www.instagram.com/stepbytech/'
                target='_blank'
                className='!translate-y-0 hover:underline'
              >
                Instagram
              </Link>
              <svg width='10' height='9' viewBox='0 0 10 9' fill='none' xmlns='http://www.w3.org/2000/svg'>
                <path
                  d='M1.42383 8.0582L8.46303 1.01953M8.46303 1.01953L2.15564 1.01953M8.46303 1.01953V7.32692'
                  stroke='#FFFCF1'
                  strokeLinecap='round'
                  strokeLinejoin='round'
                />
              </svg>
            </li>
            <li className='flex items-end gap-[0.625rem]'>
              <Link
                href='https://www.linkedin.com/company/stepbytech1/'
                target='_blank'
                className='!translate-y-0 hover:underline'
              >
                LinkedIn
              </Link>
              <svg width='10' height='9' viewBox='0 0 10 9' fill='none' xmlns='http://www.w3.org/2000/svg'>
                <path
                  d='M1.42383 8.0582L8.46303 1.01953M8.46303 1.01953L2.15564 1.01953M8.46303 1.01953V7.32692'
                  stroke='#FFFCF1'
                  strokeLinecap='round'
                  strokeLinejoin='round'
                />
              </svg>
            </li>
          </ul>
          <div className='flex items-center justify-between sm:items-end sm:justify-end'>
            <span className='text-[0.625rem] text-[#ffffff99]'>© 2024 — All Rights Reserved</span>
            <button
              onClick={() =>
                lenis?.scrollTo(0, {
                  duration: 1,
                  easing: (i) => 1 - Math.pow(1 - i, 4),
                })
              }
              className='test flex size-[2.5rem] shrink-0 items-center justify-center rounded-full bg-white sm:hidden'
            >
              <svg
                className='size-4'
                width='15'
                height='16'
                viewBox='0 0 15 16'
                fill='none'
                xmlns='http://www.w3.org/2000/svg'
              >
                <path d='M7.5 16L7.5 2M7.5 2L1.5 8M7.5 2L13.5 8' stroke='#18191B' strokeWidth='1.5' />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
