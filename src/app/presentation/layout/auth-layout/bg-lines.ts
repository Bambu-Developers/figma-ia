import { ChangeDetectionStrategy, Component } from '@angular/core';

/**
 * Decorative diagonal "Bg Lines" artwork from the BCB design system.
 * Purely ornamental: the host is marked aria-hidden so assistive tech skips it.
 * Faithful reproduction of the Figma node (size 362x252); each sliver SVG is
 * stretched (preserveAspectRatio="none") and rotated by its wrapper.
 */
@Component({
  selector: 'app-bg-lines',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    'aria-hidden': 'true',
    class: 'block relative h-[252px] w-[362px]',
  },
  template: `
    <div class="absolute flex inset-[36.98%_27.79%_30.05%_49.19%] items-center justify-center" style="container-type: size;">
      <div class="flex-none h-[hypot(96.2441cqw,96.2439cqh)] rotate-[-44.91deg] skew-x-[0.18deg] w-[hypot(3.75587cqw,-3.75612cqh)]">
        <img alt="" class="absolute inset-0 block size-full max-w-none" src="/assets/auth/bg/rect-368.svg" />
      </div>
    </div>
    <div class="absolute flex inset-[2.51%_24.15%_64.52%_52.83%] items-center justify-center" style="container-type: size;">
      <div class="flex-none h-[hypot(96.2441cqw,96.2439cqh)] rotate-[-44.91deg] skew-x-[0.18deg] w-[hypot(3.75587cqw,-3.75612cqh)]">
        <img alt="" class="absolute inset-0 block size-full max-w-none" src="/assets/auth/bg/rect-368.svg" />
      </div>
    </div>
    <div class="absolute inset-[26.92%_6.85%_6.96%_49.05%]">
      <img alt="" class="absolute inset-0 block size-full max-w-none" src="/assets/auth/bg/path-3588.svg" />
    </div>
    <div class="absolute flex inset-[20.15%_1.3%_15.52%_53.78%] items-center justify-center" style="container-type: size;">
      <div class="flex-none h-[hypot(95.333cqw,95.333cqh)] rotate-[-44.91deg] skew-x-[0.18deg] w-[hypot(4.66701cqw,-4.66701cqh)]">
        <img alt="" class="absolute inset-0 block size-full max-w-none" src="/assets/auth/bg/rect-370.svg" />
      </div>
    </div>
    <div class="absolute flex inset-[18.29%_0_19.21%_56.36%] items-center justify-center" style="container-type: size;">
      <div class="flex-none h-[hypot(98.1234cqw,98.1234cqh)] rotate-[-44.91deg] skew-x-[0.18deg] w-[hypot(1.8766cqw,-1.8766cqh)]">
        <img alt="" class="absolute inset-0 block size-full max-w-none" src="/assets/auth/bg/rect-371.svg" />
      </div>
    </div>
    <div class="absolute flex inset-[19.24%_1.17%_18.69%_55.48%] items-center justify-center" style="container-type: size;">
      <div class="flex-none h-[hypot(98.803cqw,98.8031cqh)] rotate-[-44.91deg] skew-x-[0.18deg] w-[hypot(1.19698cqw,-1.1969cqh)]">
        <img alt="" class="absolute inset-0 block size-full max-w-none" src="/assets/auth/bg/rect-372.svg" />
      </div>
    </div>
    <div class="absolute flex inset-[0_37.56%_37.93%_19.1%] items-center justify-center" style="container-type: size;">
      <div class="flex-none h-[hypot(98.803cqw,98.8031cqh)] rotate-[-44.91deg] skew-x-[0.18deg] w-[hypot(1.19698cqw,-1.1969cqh)]">
        <img alt="" class="absolute inset-0 block size-full max-w-none" src="/assets/auth/bg/rect-372.svg" />
      </div>
    </div>
    <div class="absolute inset-[47.3%_62.09%_0.04%_0.35%]">
      <img alt="" class="absolute inset-0 block size-full max-w-none" src="/assets/auth/bg/path-3589.svg" />
    </div>
    <div class="absolute inset-[47.3%_62.09%_0.04%_0.35%]">
      <img alt="" class="absolute inset-0 block size-full max-w-none" src="/assets/auth/bg/path-3589.svg" />
    </div>
    <div class="absolute flex inset-[23.16%_35.78%_20.64%_24.98%] items-center justify-center" style="container-type: size;">
      <div class="flex-none h-[hypot(82.5036cqw,82.5036cqh)] rotate-[-44.91deg] skew-x-[0.18deg] w-[hypot(17.4964cqw,-17.4964cqh)]">
        <img alt="" class="absolute inset-0 block size-full max-w-none" src="/assets/auth/bg/rect-374.svg" />
      </div>
    </div>
    <div class="absolute inset-[5.57%_33.11%_0_0.82%]">
      <img alt="" class="absolute inset-0 block size-full max-w-none" src="/assets/auth/bg/path-3590.svg" />
    </div>
    <div class="absolute inset-[5.57%_33.11%_0_0.82%]">
      <img alt="" class="absolute inset-0 block size-full max-w-none" src="/assets/auth/bg/path-3590.svg" />
    </div>
    <div class="absolute inset-[15.34%_40.11%_0.04%_0]">
      <img alt="" class="absolute inset-0 block size-full max-w-none" src="/assets/auth/bg/path-3591.svg" />
    </div>
    <div class="absolute inset-[15.34%_40.11%_0.04%_0]">
      <img alt="" class="absolute inset-0 block size-full max-w-none" src="/assets/auth/bg/path-3591.svg" />
    </div>
    <div class="absolute inset-[70.76%_54.54%_0.04%_25.07%]">
      <img alt="" class="absolute inset-0 block size-full max-w-none" src="/assets/auth/bg/path-3592.svg" />
    </div>
    <div class="absolute inset-[53.24%_14.44%_0.01%_46.56%]">
      <img alt="" class="absolute inset-0 block size-full max-w-none" src="/assets/auth/bg/path-3593.svg" />
    </div>
    <div class="absolute inset-[78.07%_65.67%_1.13%_19.28%]">
      <img alt="" class="absolute inset-0 block size-full max-w-none" src="/assets/auth/bg/path-3594.svg" />
    </div>
  `,
})
export class BgLines {}
