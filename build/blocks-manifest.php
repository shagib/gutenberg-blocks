<?php
// This file is generated. Do not modify it manually.
return array(
	'heading' => array(
		'$schema' => 'https://schemas.wp.org/trunk/block.json',
		'apiVersion' => 3,
		'name' => 'desi/heading',
		'version' => '0.1.0',
		'title' => 'Heading',
		'category' => 'common',
		'description' => 'My First Block',
		'example' => array(
			
		),
		'supports' => array(
			'html' => false,
			'anchor' => true
		),
		'attributes' => array(
			'text' => array(
				'type' => 'string',
				'default' => 'Hello World'
			),
			'bgColor' => array(
				'type' => 'string',
				'default' => '#ffffff'
			)
		),
		'textdomain' => 'gutenberg-blocks',
		'editorScript' => 'file:./index.js',
		'editorStyle' => 'file:./index.css',
		'style' => 'file:./style-index.css',
		'viewScript' => 'file:./view.js'
	)
);
