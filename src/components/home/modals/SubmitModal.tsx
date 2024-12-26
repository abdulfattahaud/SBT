"use client";
import Image from "next/image";
import { useRef, useState } from "react";
import { useForm } from "react-hook-form";
import axios from "axios";
import { useToast } from "@/src/hooks/use-toast";
import { useLenis } from "lenis/react";

interface SubmitModalProps {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  companyName: string;
  howYouHearAboutUs: string;
  types: string[] | null;
  approve: boolean;
}

const defaultValues: SubmitModalProps = {
  firstName: "",
  lastName: "",
  email: "",
  phone: "",
  companyName: "",
  howYouHearAboutUs: "",
  types: [] as string[],
  approve: false,
};

const CustomCheckBox = ({
  label,
  id,
  checked,
  onChange,
}: {
  label: string;
  id: string;
  checked: boolean;
  onChange: () => void;
}) => {
  const ref = useRef<HTMLInputElement>(null);
  //   const [checked, setChecked] = useState(false);

  return (
    <div className='flex items-center gap-4'>
      <div
        onClick={() => {
          if (ref.current) {
            ref.current.checked = !checked;
            // onChange();
            onChange();
          }
          // ref.current?.defaultChecked && setChecked(!checked)
        }}
        className='check-placeholder relative flex size-[2.625rem] shrink-0 cursor-pointer items-center justify-center border-2 border-[#00000033] bg-[#0000000D]'
      >
        <div className='absolute left-[-0.125rem] top-[-0.125rem] size-[.125rem] bg-[#000]' />
        <div className='absolute left-[calc(100%)] top-[-0.125rem] size-[.125rem] bg-[#000]' />
        <div className='absolute left-[-0.125rem] top-[100%] size-[.125rem] bg-[#000]' />
        <div className='absolute left-[100%] top-[100%] size-[.125rem] bg-[#000]' />
        <Image
          src='/purple-diamond.png'
          width={20}
          height={30}
          className={`h-[30px] w-[20px] ${checked ? "block" : "hidden"}`}
          alt='Diamond'
        />
      </div>
      <input
        ref={ref}
        // onChange={(e) => setChecked(e.target.checked)}
        onChange={onChange}
        type='checkbox'
        id={id}
        name={id}
        // {...register}
        value={id}
        className='hidden'
      />
      <label htmlFor={id} className='cursor-pointer text-sm sm:text-base'>
        {label}
      </label>
    </div>
  );
};

export default function SubmitModal() {
  const lenis = useLenis();
  const {
    register,
    formState: { errors },
    handleSubmit,
    setValue,
    resetField,
    watch,
  } = useForm({ defaultValues });
  const [checkBoxes, setCheckBoxes] = useState([
    { label: "UI / UX Design", checked: false },
    { label: "Web Development", checked: false },
    { label: "Branding", checked: false },
    { label: "Landing page Design", checked: false },
    { label: "Mobile Development", checked: false },
    { label: "SEO /  Email Marketing", checked: false },
    { label: "3D Design Rendering & Animation", checked: false },
    { label: "Software Development", checked: false },
    { label: "Marketing - Other", checked: false },
  ]);
  const [approve, setApprove] = useState(false);
  const first_name = watch("firstName");
  const last_name = watch("lastName");
  const email = watch("email");
  const phone = watch("phone");
  const company_name = watch("companyName");
  const hear_about_us = watch("howYouHearAboutUs");

  register("types", {
    required: {
      value: true,
      message: "Please select at least one type",
    },
  });
  register("approve", {
    required: {
      value: true,
      message: "Please approve",
    },
  });
  const { toast } = useToast();

  const handleCheckBoxChange = (index: number) => {
    const newCheckBoxes = [...checkBoxes];
    newCheckBoxes[index].checked = !newCheckBoxes[index].checked;
    setCheckBoxes(newCheckBoxes);
    setValue(
      "types",
      newCheckBoxes.filter((item) => item.checked).map((item) => item.label),
    );
  };

  const reset = () => {
    resetField("firstName");
    resetField("lastName");
    resetField("email");
    resetField("howYouHearAboutUs", {
      defaultValue: "",
    });
    resetField("phone");
    resetField("companyName");
    setCheckBoxes(checkBoxes.map((item) => ({ ...item, checked: false })));
    setValue("types", []);
  };

  const submit = async (data: typeof defaultValues) => {
    await axios
      .post(
        `${process.env.NEXT_PUBLIC_API_URL}/api/landing/quotation`,
        {
          first_name: data.firstName,
          last_name: data.lastName,
          email: data.email,
          phone: data.phone,
          company_name: data.companyName,
          hear_about_us: data.howYouHearAboutUs,
          types: data.types,
        },
        {
          headers: {
            "x-api-key": `${process.env.NEXT_PUBLIC_AUTH_API_KEY}`,
          },
        },
      )
      .then((res) => {
        if (res.data.message === "success") {
          reset();
          toast({
            title: "Success",
            description: res.data.data.result,
            variant: "default",
          });
          document.body.classList.remove("submit-modal-open");
          document.body.classList.remove("overflow-hidden");
          document.body.removeAttribute("data-lenis-prevent");
          lenis?.start();
        }
      })
      .catch((err) => {
        console.log(err);
      });
  };

  return (
    <div className='modal-wrapper submit-modal'>
      <div data-lenis-prevent className='modal px-[1.25rem] pb-4 pt-[5rem] sm:p-[2.5rem]'>
        <button
          onClick={() => {
            document.body.classList.remove("submit-modal-open");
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
        </button>
        <header className='mb-[1.25rem] md:max-w-[72%]'>
          <h2
            className='mb-[5rem] text-[1.375rem] leading-[144%] sm:text-[clamp(0.875rem,0.5578rem+1.5198vw,1.5rem)] md:text-[clamp(1.5rem,0.5647rem+1.5086vw,2.375rem)] xl:mb-[3rem]'
            style={{
              background: "linear-gradient(180deg, #000000 0%, #BABABA 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              color: "transparent",
            }}
          >
            Partner with us to transform your ideas into reality with innovative, custom-built tech solutions.
            Experience a collaborative journey that drives success and growth.
          </h2>
        </header>
        <form onSubmit={handleSubmit(submit)}>
          <div className='inputs mb-[1.25rem] grid gap-x-[3.5rem] gap-y-[1.5rem] text-base leading-[1.25rem] sm:grid-cols-2 sm:text-[1.25rem] sm:leading-[1.625rem] xl:gap-x-[2rem]'>
            <div
              className={`relative flex items-center rounded-[.875rem] border border-[#00000033] px-[1.5rem] py-[1.125rem] transition-colors ${first_name && "bg-[#E8E8E8]"}`}
            >
              <input
                type='text'
                placeholder='First Name'
                {...register("firstName", {
                  required: {
                    value: true,
                    message: "First Name is required",
                  },
                })}
                className='w-full bg-transparent text-[#000000] outline-none'
              />
              {errors.firstName && (
                <span className='absolute left-[0] top-[-20%] translate-y-[-50%] text-sm text-red-500 sm:left-auto sm:right-[1.5rem] sm:top-1/2'>
                  {errors.firstName.message}
                </span>
              )}
            </div>
            <div
              className={`relative flex items-center rounded-[1.125rem] border border-[#00000033] px-[1.5rem] py-[1.125rem] transition-colors ${last_name && "bg-[#E8E8E8]"}`}
            >
              <input
                type='text'
                placeholder='Last Name'
                {...register("lastName", {
                  required: {
                    value: true,
                    message: "Last Name is required",
                  },
                })}
                className='w-full bg-transparent text-[#000000] outline-none'
              />
              {errors.lastName?.message && (
                <span className='absolute left-[0] top-[-20%] translate-y-[-50%] text-sm text-red-500 sm:left-auto sm:right-[1.5rem] sm:top-1/2'>
                  {errors.lastName?.message}
                </span>
              )}
            </div>
            <div
              className={`relative flex items-center rounded-[0.875rem] border border-[#00000033] px-[1.5rem] py-[1.125rem] transition-colors ${email && "bg-[#E8E8E8]"}`}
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
                    message: "Invalid email address",
                  },
                })}
                className='w-full bg-transparent text-[#000000] outline-none'
              />
              {errors.email && (
                <span className='absolute left-[0] top-[-20%] translate-y-[-50%] text-sm text-red-500 sm:left-auto sm:right-[1.5rem] sm:top-1/2'>
                  {errors.email.message}
                </span>
              )}
            </div>
            <div
              className={`relative flex items-center rounded-[.875rem] border border-[#00000033] px-[1.5rem] py-[1.125rem] transition-colors ${phone && "bg-[#E8E8E8]"}`}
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
                className='w-full bg-transparent text-[#000000] outline-none'
              />
              {errors.phone && (
                <span className='absolute left-[0] top-[-20%] translate-y-[-50%] text-sm text-red-500 sm:left-auto sm:right-[1.5rem] sm:top-1/2'>
                  {errors.phone.message}
                </span>
              )}
            </div>
            <div
              className={`relative flex items-center rounded-[.875rem] border border-[#00000033] px-[1.5rem] py-[1.125rem] transition-colors ${company_name && "bg-[#E8E8E8]"}`}
            >
              <input
                type='text'
                placeholder='Company Name'
                {...register("companyName", {
                  required: {
                    value: true,
                    message: "Company Name is required",
                  },
                })}
                className='w-full bg-transparent text-[#000000] outline-none'
              />
              {errors.companyName && (
                <span className='absolute left-[0] top-[-20%] translate-y-[-50%] text-sm text-red-500 sm:left-auto sm:right-[1.5rem] sm:top-1/2'>
                  {errors.companyName.message}
                </span>
              )}
            </div>
            <div
              className={`relative rounded-[.875rem] border border-[#00000033] px-[1.5rem] py-[1.125rem] transition-colors ${hear_about_us && "bg-[#E8E8E8]"}`}
            >
              {/* <input
                type='text'
                placeholder='How you hear about us'
                {...register("howYouHearAboutUs", { required: false })}
                className='w-full  text-[#000000] outline-none'
              /> */}
              <select
                {...register("howYouHearAboutUs", { required: false })}
                defaultValue=''
                className='w-full bg-transparent outline-none'
              >
                <option className='text-xs' value='' unselectable='on'>
                  How you hear about us
                </option>
                <option className='text-xs' value='Google'>
                  Google
                </option>
                <option className='text-xs' value='Facebook'>
                  Facebook
                </option>
                <option className='text-xs' value='Instagram'>
                  Instagram
                </option>
                <option className='text-xs' value='LinkedIn'>
                  LinkedIn
                </option>
                <option className='text-xs' value='Referral'>
                  Referral
                </option>
                <option className='text-xs' value='Other'>
                  Other
                </option>
              </select>
            </div>
          </div>
          <div className='checks mb-[3.375rem] grid gap-3 sm:grid-cols-3'>
            {checkBoxes.map((checkBox, index) => (
              <CustomCheckBox
                key={index}
                id={`check${index}`}
                label={checkBox.label}
                checked={checkBox.checked}
                onChange={() => handleCheckBoxChange(index)}
              />
            ))}
            {errors.types && <span className='right-[1.5rem] top-1/2 text-red-500'>{errors.types!.message}</span>}
          </div>
          <div className='relative'>
            <CustomCheckBox
              id={"check10"}
              label={"I consent to processing of my personal data entered above for Step By Tech to contact me"}
              checked={approve}
              onChange={() => {
                setApprove(!approve);
                setValue("approve", !approve);
              }}
            />
            {errors.approve && (
              <span className='absolute left-0 top-[-30px] text-red-500 sm:left-[58px] sm:top-[30px]'>
                {errors.approve!.message}
              </span>
            )}
          </div>
          <button
            id='submit'
            type='submit'
            className='mx-auto mt-[1.25rem] flex h-[4.125rem] w-full cursor-pointer items-center justify-end rounded-[5rem] bg-white p-2 pl-[32px] text-[1.5rem] font-medium sm:h-[5.5rem] sm:w-[25rem] sm:text-[1.875rem]'
            style={{
              boxShadow: "0px 4px 100px 0px #55555540",
            }}
          >
            <label htmlFor='submit' className='mx-auto cursor-pointer'>
              Submit
            </label>
            <div className='flex h-full w-[5.5rem] items-center justify-center self-end rounded-full bg-[#854CFF] px-[1.625rem]'>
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
