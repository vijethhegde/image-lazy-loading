import { Directive, ElementRef, Input, OnInit, OnDestroy } from '@angular/core';

@Directive({
  selector: '[appLazyLoad]',
})
export class LazyLoad implements OnInit, OnDestroy {
  @Input('appLazyLoad') lazyImageSrc!: string; // The actual image URL to load lazily
  private observer!: IntersectionObserver;

  constructor(private el: ElementRef<HTMLImageElement>) {} 

  ngOnInit() {
    const img = this.el.nativeElement;

    // Set a tiny transparent placeholder so the image space is reserved
    const placeholder =
      'data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///ywAAAAAAQABAAACAUwAOw==';
    img.src = placeholder;

    // Create an IntersectionObserver to watch when the image comes into the viewport
    this.observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          img.src = this.lazyImageSrc; // Replace placeholder with the actual image
          this.observer.unobserve(img); // Stop observing this image after it loads
        }
      });
    });

    this.observer.observe(img); // Start observing the image
  }

  ngOnDestroy() {
    // Clean up the observer when the directive is destroyed
    if (this.observer) {
      this.observer.disconnect();
    }
  }
}
