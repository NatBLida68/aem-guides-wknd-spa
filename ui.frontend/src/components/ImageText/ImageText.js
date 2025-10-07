import React, {Component} from 'react';
import {MapTo} from '@adobe/aem-react-editable-components';

require('./ImageText.scss');

export const ImageTextEditConfig = {

    emptyLabel: 'Image Text Component',

    isEmpty: function(props) {
        return !props || !props.src || !props.text;
    }
};

export default class ImageText extends Component {

    get content() {
        return  <div class="image-text-wrapper">
                <div class="image-wrapper">
                <img
                className="Image-src"
                src={this.props.src}
                alt="alt"
                title={this.props.title ? this.props.title : 'alt'} />
                </div>
                <div class="text-wrapper">
                <h3>{this.props.text}</h3>
                </div>
                </div>;
    }

    render() {
        if(ImageTextEditConfig.isEmpty(this.props)) {
            return null;
        }

        return (
                <div className="ImageText">
                    {this.content}
                </div>
        );
    }
}

MapTo('wknd-spa-react/components/imagetext')(ImageText, ImageTextEditConfig);