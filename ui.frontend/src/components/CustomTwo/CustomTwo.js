import React, {Component} from 'react';
import {MapTo} from '@adobe/aem-react-editable-components';

export const CustomTwoEditConfig = {

    emptyLabel: 'Custom Two',

    isEmpty: function(props) {
        return !props || !props.message || props.message.trim().length < 1;
    }
};

export default class CustomTwo extends Component {

    render() {
        if(CustomTwoEditConfig.isEmpty(this.props)) {
            return null;
        }

        return (
            <div className="CustomComponent-two">
                <h2 className="CustomComponent-two__message">{this.props.message}</h2>
            </div>
        );
    }
}

MapTo('wknd-spa-react/components/custom-component-two')(CustomTwo, CustomTwoEditConfig);
