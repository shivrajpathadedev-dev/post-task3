import { Component, Input, OnInit } from '@angular/core';
import { Ipost } from 'src/app/model/post';
import { PostService } from 'src/app/service/post.service';

@Component({
  selector: 'app-post-dashboard',
  templateUrl: './post-dashboard.component.html',
  styleUrls: ['./post-dashboard.component.scss']
})
export class PostDashboardComponent implements OnInit {
  editObj!:Ipost
  @Input() getEdit!:Array<Ipost> 

PostArr:Array<Ipost>= [
  {
    id: '101',
    title: 'Angular',
    content: 'Angular is a powerful TypeScript-based framework used to build dynamic and scalable web applications.'
  },
  {
    id: '102',
    title: 'Node JS',
    content: 'Node JS is a JavaScript runtime environment that allows developers to build fast server-side applications.'
  },
  {
    id: '103',
    title: 'React',
    content: 'React is a popular JavaScript library used for building interactive user interfaces and single-page applications.'
  },
  {
    id: '104',
    title: 'MongoDB',
    content: 'MongoDB is a NoSQL database that stores data in flexible JSON-like documents for better scalability.'
  },
  {
    id: '105',
    title: 'Express JS',
    content: 'Express JS is a lightweight web framework for Node JS that helps create APIs and web applications efficiently.'
  }
];
  constructor(
    private _snackbar:PostService
  ) { }

  ngOnInit(): void {
  }

  getAddPost(post:Ipost){
    this.PostArr.push(post)
  this._snackbar.opensnackbar(`The post ${post.title} is added successfully!!!`)
  }

  getremovepost(removepost:string){
    let get_index=this.PostArr.findIndex(t=>t.id===removepost)
    let removePost=this.PostArr.splice(get_index,1)
    this._snackbar.opensnackbar(`The Post ${removePost[0].title} is removed successfully!!!`)
  }

  getedit(editPost:Ipost){
  this.editObj=editPost
  }

  getUpdatePost(updatePost:Ipost){
    let get_index=this.PostArr.findIndex(t=>t.id===updatePost.id)
    this.PostArr[get_index]=updatePost
  }
}
