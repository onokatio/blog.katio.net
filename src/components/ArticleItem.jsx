import React from "react"

export default class ArticleItem extends React.Component {
	render() {
		return (
			<li className="ArticleItem card">
				<div className="card-body">
					<h5 className="card-title">{this.props.title}</h5>
					{this.props.date && <p className="card-subtitle mb-2 text-muted">{this.props.date}</p>}
					<p className="card-text">{this.props.summary}</p>
					<a className="card-link" href={this.props.link}>Read more</a>
				</div>
			</li>
		)
	}
}
