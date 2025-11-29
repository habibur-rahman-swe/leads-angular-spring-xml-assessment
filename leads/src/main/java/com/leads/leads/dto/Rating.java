package com.leads.leads.dto;

import com.fasterxml.jackson.annotation.JsonProperty;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import lombok.ToString;

@Data
@NoArgsConstructor
@AllArgsConstructor
@ToString
public class Rating {
	@JsonProperty("rate")
	private double rate;

	@JsonProperty("count")
	private int count;
}
