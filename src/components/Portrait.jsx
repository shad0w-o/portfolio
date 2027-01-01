// Coordinates follow the silhouette in the 720 × 720 profile photo.
export default function Portrait() {
  return (
    <svg className="portrait" viewBox="119 197 514 530" aria-hidden="true">
      <defs>
        <path id="portrait-shape" d="M128 720 L141 681 C140 658 121 642 135 610
            Q147 581 155 547 L164 526 181 517
            Q172 465 183 447 L193 432 175 387 183 382 211 431 217 430
            213 372 223 372 229 432 235 432 322 379 326 379
            320 366 302 374 305 360 288 374 291 358 278 362
            256 354 283 344 255 340 271 342 299 319 271 320
            284 306 308 286 319 223 Q355 189 409 228
            L420 280 438 295 449 312 430 303 444 332
            462 338 469 332 463 342 448 349 458 364 449 357
            436 358 436 365 430 363 434 376 413 364 399 383
            421 412 510 474 519 447 529 452 542 389 549 387 544 449
            550 452 582 392 590 397 568 443 578 476
            562 524 570 568 577 574 608 633 607 686 624 720" />
        <clipPath id="portrait-outline">
          <use href="#portrait-shape" />
        </clipPath>
        <filter id="portrait-detail" colorInterpolationFilters="sRGB">
          <feGaussianBlur stdDeviation="3" result="soft" />
          <feComposite in="SourceGraphic" in2="soft" operator="arithmetic" k2="1.35" k3="-0.35" />
        </filter>
      </defs>
      <use href="#portrait-shape" fill="none" stroke="#ece7dd" strokeOpacity=".65"
        strokeWidth="9" strokeLinejoin="round" />
      <image filter="url(#portrait-detail)" href="/pfp.jpeg" width="720" height="720" clipPath="url(#portrait-outline)" />
    </svg>
  );
}
