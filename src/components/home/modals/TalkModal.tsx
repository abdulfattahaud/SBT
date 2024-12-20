"use client";
import { useToast } from "@/src/hooks/use-toast";
import axios from "axios";
import { useLenis } from "lenis/react";
import Link from "next/link";
import { useForm } from "react-hook-form";
// import ReCAPTCHA from "react-google-recaptcha";
// import { useRef, useState } from "react";

export default function TalkModal() {
  const lenis = useLenis();
  const { toast } = useToast();
  // const [reCaptchaVal, setReCaptchaVal] = useState("");
  // const recaptchaRef = useRef<ReCAPTCHA>(null);

  const {
    register,
    handleSubmit,
    formState: { errors },
    resetField,
    watch,
  } = useForm({
    defaultValues: {
      fullName: "",
      email: "",
      phone: "",
      message: "",
    },
  });
  const name = watch("fullName");
  const email = watch("email");
  const phone = watch("phone");
  const message = watch("message");

  const reset = () => {
    resetField("fullName");
    resetField("email");
    resetField("phone");
    resetField("message");
  };

  const submit = async (data: any) => {
    // if (!recaptchaRef.current) return;
    // if (reCaptchaVal === "") {
    //   toast({
    //     title: "Please verify you are not a robot",
    //     description: "Please verify you are not a robot",
    //   });
    //   return;
    // }
    await axios
      .post(
        "https://testing.api.stepbytech.com/api/landing/contact-us",
        {
          full_name: data.fullName,
          email: data.email,
          message: data.message,
        },
        {
          headers: {
            "x-api-key": `${process.env.NEXT_PUBLIC_AUTH_API_KEY}`,
          },
        },
      )
      .then((res) => {
        if ((res.data.message = "success")) {
          reset();
          toast({
            title: "Success",
            description: "Message sent successfully",
          });
          // setReCaptchaVal("");
          // if (recaptchaRef.current) recaptchaRef.current.reset();
          document.body.classList.remove("talk-modal-open");
          document.body.classList.remove("overflow-hidden");
          document.body.removeAttribute("data-lenis-prevent");
          lenis?.start();
        }
      })
      .catch((err) => {
        console.log(err);

        toast({
          title: "Error",
          description: "Message not sent, something went wrong",
        });
      });
  };
  return (
    <div className='modal-wrapper talk-modal'>
      <div className='modal flex flex-col px-[1.25rem] pb-4 pt-[3.75rem] sm:p-[2.5rem]'>
        <div
          onClick={() => {
            document.body.classList.remove("talk-modal-open");
            document.body.classList.remove("overflow-hidden");
            document.body.removeAttribute("data-lenis-prevent");
            lenis?.start();
            reset();
          }}
          className='absolute right-[25px] top-[22px] flex size-[2.5rem] cursor-pointer items-center justify-center rounded-full bg-black'
        >
          <svg
            className='size-[0.625rem]'
            width='10'
            height='10'
            viewBox='0 0 10 10'
            fill='none'
            xmlns='http://www.w3.org/2000/svg'
          >
            <path
              fillRule='evenodd'
              clipRule='evenodd'
              d='M9.06575 0.934026C9.35865 1.22692 9.35865 1.70179 9.06575 1.99469L1.99469 9.06575C1.70179 9.35865 1.22692 9.35865 0.934026 9.06575C0.641133 8.77286 0.641133 8.29799 0.934026 8.00509L8.00509 0.934026C8.29799 0.641132 8.77286 0.641132 9.06575 0.934026Z'
              fill='white'
            />
            <path
              fillRule='evenodd'
              clipRule='evenodd'
              d='M9.06575 9.06575C8.77286 9.35865 8.29799 9.35865 8.00509 9.06575L0.934025 1.99469C0.641132 1.70179 0.641132 1.22692 0.934025 0.934025C1.22692 0.641132 1.70179 0.641132 1.99469 0.934025L9.06575 8.00509C9.35865 8.29799 9.35865 8.77286 9.06575 9.06575Z'
              fill='white'
            />
          </svg>
        </div>
        <header className='mb-[1.5rem]'>
          <h2
            className='text-[1.25rem] leading-[144%] sm:text-[clamp(0.875rem,0.5578rem+1.5198vw,1.5rem)] md:text-[clamp(1.5rem,0.5647rem+1.5086vw,2.375rem)]'
            style={{
              background: "linear-gradient(180deg, #FFFFFF 0%, #000000 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              color: "transparent",
            }}
          >
            Ready for the SBT effect?
            <br className='sm:hidden' /> Get in touch.
          </h2>
        </header>
        <div className='mb-[30px] hidden gap-4 sm:flex'>
          <Link
            href='https://www.linkedin.com/company/stepbytech1/'
            target='_blank'
            className='w-max rounded-[65px] border-2 px-5 py-2 text-base'
          >
            LinkedIn
          </Link>
          <Link
            target='_blank'
            href='https://www.facebook.com/profile.php?id=100083937965148'
            className='w-max rounded-[65px] border-2 px-5 py-2 text-base'
          >
            Facebook
          </Link>
          <Link
            href='https://x.com/StepByTech1'
            target='_blank'
            className='w-max rounded-[65px] border-2 px-5 py-2 text-base'
          >
            Twitter(x)
          </Link>
          <Link
            href='https://www.instagram.com/stepbytech/'
            target='_blank'
            className='w-max rounded-[65px] border-2 px-5 py-2 text-base'
          >
            Instagram
          </Link>
        </div>
        <form onSubmit={handleSubmit(submit)} className='flex flex-1 flex-col justify-between'>
          <div className='inputs mb-[1.25rem] grid grid-cols-1 gap-5 text-black sm:grid-cols-2'>
            <div
              className={`relative rounded-[.875rem] border border-[#00000033] px-[1.5rem] py-[1.125rem] transition-colors sm:col-span-2 ${name && "bg-[#E8E8E8]"}`}
            >
              <input
                type='text'
                placeholder='Full Name'
                {...register("fullName", {
                  required: {
                    value: true,
                    message: "Full Name is required",
                  },
                })}
                className={`w-full bg-transparent text-[1.25rem] leading-[1.625rem] text-[#000000] outline-none`}
              />
              {errors.fullName && (
                <span className='absolute right-[1.5rem] top-1/2 translate-y-[-50%] text-red-500'>
                  {errors.fullName.message}
                </span>
              )}
            </div>
            <div
              className={`relative rounded-[.875rem] border border-[#00000033] px-[1.5rem] py-[1.125rem] transition-colors ${email && "bg-[#E8E8E8]"}`}
            >
              <input
                type='text'
                placeholder='Email'
                {...register("email", {
                  required: {
                    value: true,
                    message: "Email is required",
                  },
                  pattern: {
                    value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,4}$/i,
                    message: "Invalid email",
                  },
                })}
                className={`w-full bg-transparent text-[1.25rem] leading-[1.625rem] text-[#000000] outline-none`}
              />
              {errors.email && (
                <span className='absolute right-[1.5rem] top-1/2 translate-y-[-50%] text-red-500'>
                  {errors.email.message}
                </span>
              )}
            </div>
            <div
              className={`relative rounded-[.875rem] border border-[#00000033] px-[1.5rem] py-[1.125rem] transition-colors ${phone && "bg-[#E8E8E8]"}`}
            >
              <input
                type='text'
                placeholder='Phone'
                {...register("phone", {
                  required: {
                    value: true,
                    message: "Phone is required",
                  },
                  pattern: {
                    value: /^[0-9]{7,15}$/,
                    message: "Invalid phone number",
                  },
                })}
                className={`w-full bg-transparent text-[1.25rem] leading-[1.625rem] text-[#000000] outline-none`}
              />
              {errors.phone && (
                <span className='absolute right-[1.5rem] top-1/2 translate-y-[-50%] text-red-500'>
                  {errors.phone.message}
                </span>
              )}
            </div>

            <div
              className={`relative h-[12.5rem] rounded-[.875rem] border border-[#00000033] px-[1.5rem] py-[1.125rem] transition-colors sm:col-span-2 ${message && "bg-[#E8E8E8]"}`}
            >
              <textarea
                {...register("message", {
                  required: {
                    value: true,
                    message: "Message is required",
                  },
                })}
                className={`h-full w-full resize-none bg-transparent outline-none`}
              />
              {errors.message && (
                <span className='absolute bottom-0 left-[1.5rem] translate-y-[-50%] text-red-500'>
                  {errors.message.message}
                </span>
              )}
            </div>
          </div>
          {/* <ReCAPTCHA
            ref={recaptchaRef}
            onChange={(e) => setReCaptchaVal(e!)}
            className='w-full'
            type='image'
            sitekey='6LedA2UqAAAAAPjUi_Bc_s-i6mo2Oc7Ye5vjj1B3'
          /> */}
          <button
            id='submit'
            type='submit'
            className='mx-auto mt-[1.25rem] flex h-[4.125rem] w-full cursor-pointer items-center justify-end rounded-[5rem] bg-white p-2 pl-[2rem] text-[1.5rem] font-medium sm:h-[5.5rem] sm:w-[25rem] sm:text-[1.875rem]'
            style={{
              boxShadow: "0px 4px 100px 0px #55555540",
            }}
          >
            <label htmlFor='submit' className='mx-auto cursor-pointer'>
              Submit
            </label>
            <div className='flex h-full w-[4.125rem] items-center justify-center self-end rounded-full bg-[#854CFF] px-[1.625rem] sm:w-[5.5rem]'>
              <svg
                className='h-[.875rem] w-4'
                width='17'
                height='14'
                viewBox='0 0 17 14'
                fill='none'
                xmlns='http://www.w3.org/2000/svg'
              >
                <path
                  d='M16.8456 1.63536C16.8456 1.16223 16.3418 0.778675 15.7204 0.778675L5.59354 0.778675C4.9721 0.778675 4.46833 1.16223 4.46833 1.63536C4.46833 2.1085 4.9721 2.49205 5.59354 2.49205H14.5952V9.34557C14.5952 9.8187 15.0989 10.2023 15.7204 10.2023C16.3418 10.2023 16.8456 9.8187 16.8456 9.34557L16.8456 1.63536ZM2.21654 13.1282L16.516 2.24113L14.9247 1.02959L0.625259 11.9167L2.21654 13.1282Z'
                  fill='white'
                />
              </svg>
            </div>
          </button>
        </form>
      </div>
    </div>
  );
}
