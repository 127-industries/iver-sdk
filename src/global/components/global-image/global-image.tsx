import { Component, h, Prop, State } from '@stencil/core'

@Component({
  tag: 'global-image',
  shadow: true,
})
export class GlobalImage {
  @Prop() src: string;
  @Prop() alt: string;
  @Prop() defaultSrc: string = ''
  @State() imageSrc: string;

  componentWillLoad() {
    // Set the initial image source
    this.imageSrc = this.src;
  }

  // Handle the error event
  handleError = (event: Event) => {
    const imgElement = event.target as HTMLImageElement;
    // Only replace the source if it's not already the default source, to prevent an infinite loop if the default also fails
    if (imgElement.src !== this.defaultSrc) {
      this.imageSrc = this.defaultSrc;
    }
  }

  render() {
    return (
      <img
        src={this.imageSrc}
        alt={this.alt}
        onError={this.handleError}
      />
    );
  }
}
