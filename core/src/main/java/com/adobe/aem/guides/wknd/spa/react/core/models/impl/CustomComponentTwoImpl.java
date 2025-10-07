package com.adobe.aem.guides.wknd.spa.react.core.models.impl;

import org.apache.sling.models.annotations.*;
import org.apache.sling.models.annotations.injectorspecific.ValueMapValue;
import com.adobe.cq.export.json.ComponentExporter;
import com.adobe.cq.export.json.ExporterConstants;

import org.apache.commons.lang3.StringUtils;
import org.apache.sling.api.SlingHttpServletRequest;
import com.adobe.aem.guides.wknd.spa.react.core.models.CustomComponentTwo;

@Model(adaptables = SlingHttpServletRequest.class, adapters = { CustomComponentTwo.class,
    ComponentExporter.class }, resourceType = CustomComponentTwoImpl.RESOURCE_TYPE, defaultInjectionStrategy = DefaultInjectionStrategy.OPTIONAL)
@Exporter(name = ExporterConstants.SLING_MODEL_EXPORTER_NAME, extensions = ExporterConstants.SLING_MODEL_EXTENSION)
public class CustomComponentTwoImpl implements CustomComponentTwo {

    @ValueMapValue
    private String message;

    static final String RESOURCE_TYPE = "wknd-spa-react/components/custom-component-two";

    @Override
    public String getMessage() {
        return StringUtils.isNotBlank(message) ? message.toUpperCase() : null;
    }

    @Override
    public String getExportedType() {
        return CustomComponentTwoImpl.RESOURCE_TYPE;
    }


} 